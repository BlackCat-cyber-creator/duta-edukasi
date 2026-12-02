"""Triage cached Drive listings and extract staged school documents into the private inbox.

Run from any directory with Python 3.11+ and Node. Add --extract to read the
local PDFs (pypdf) and DOCX files. Keep original exports under content-inbox/.
"""

import argparse
import csv
import hashlib
import io
import json
import re
import subprocess
import tempfile
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile

ROOT = Path(__file__).resolve().parents[1]
INBOX = ROOT / "content-inbox"
OUT = INBOX / "inventory-math-science"
DOCUMENTS = {".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx", ".odt", ".rtf", ".zip"}
SUBJECT_TERMS = {
    "tes-masuk": r"entrance|admission|tes[t]? (?:seleksi |ujian )?masuk|seleksi masuk",
    "ipa-ipas": r"ipa|ipas|sains|science|ilmu pengetahuan alam|imso",
    "fisika": r"fisika|physics|kinemat[a-z]*|magnetism|momentum|vectors?|fluids?|fluida|thermodynamics",
    "kimia": r"kimia|chemistry|chemical|stoikiometri|stoichiometry|hydrolysis|hidrolisis|alkanes",
    "biologi": r"bio(?:logi|logy)?|genetics|genetika|biodiversity|fotosintesis",
    "matematika": r"mat(?:ematika)?|math(?:s|ematics)?|aljabar|algebra|geometr[a-z]*|bilangan|aritmatika|peluang|trigonomet[a-z]*|kalkulus|statistika|amc|aime|sasmo|simoc|hkimo|timo|pasiad|kangaroo|numerasi|kmnr\d*|wmi|itmo|ktom|pythagoras|persamaan|kuadrat|spldv|spltv|matrix|matriks|probability|lingkaran|segitiga|belah ketupat|bentuk akar|kongruensi",
    "astronomi-kebumian": r"astronomi|astronomy|kebumian|earth science",
}
SUBJECTS = {k: re.compile(r"\b(?:" + v + r")\b") for k, v in SUBJECT_TERMS.items()}
OTHER_SUBJECT = re.compile(r"\b(ips|social studies|agama|grammar|vocabulary|ekonomi|economics|sejarah|sosiologi|pkn|ppkn|pancasila|pjok|prakarya|seni|informatika|computer science|bahasa indonesia|bahasa inggris)\b")
ASSESSMENT = re.compile(r"\b(soal|paket|ujian|latihan|asesmen|ulangan|penilaian|worksheet|test|exam|paper|questions?|kuis|quiz|olimpiade|osn[a-z]?|osk|osp|ksnr\d*|tka|snbt|literasi|remedial|sumatif|formative|smk|modul|bahan ajar)\b")
PRIVATE = re.compile(r"\b(bazi|feng shui|invoice|rekening|slip gaji|payroll|absensi|daftar hadir|daftar nilai|rapor|raport|password|kartu keluarga|bukti transfer|rekening koran|jadwal (?:les|kelas)|trading|metatrader|forex)\b")


def clean(text):
    return " ".join(re.findall(r"[^\W_]+", unicodedata.normalize("NFKC", text).casefold()))


def triage(name, folder=""):
    label = clean(Path(name).stem)
    if name.startswith(("~$", "._")) or PRIVATE.search(label):
        return "exclude", []
    suffix = Path(name).suffix.lower()
    tags = [key for key, pattern in SUBJECTS.items() if pattern.search(label)]
    if OTHER_SUBJECT.search(label):
        domains = set(tags) - {"tes-masuk"}
        if "computer science" in label:
            domains.discard("ipa-ipas")
        return ("review-mixed" if domains else "out-of-scope"), sorted(domains)
    if suffix not in DOCUMENTS:
        # Images can be standalone worksheets. Extensionless names need review.
        return ("review-format" if tags or ASSESSMENT.search(label) or not suffix else "other-format"), tags
    if not (set(tags) - {"tes-masuk"}):
        tags = sorted(set(tags) | {key for key, pattern in SUBJECTS.items() if pattern.search(clean(folder))})
    if set(tags) - {"tes-masuk"}:
        return "candidate", tags
    return "review-title", tags


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False, encoding="utf-8") as fp:
        json.dump(data, fp, ensure_ascii=False, indent=2)
        fp.write("\n")
    Path(fp.name).replace(path)


def paper_sources():
    program = """import { PUBLISHED_PAPERS as papers } from './src/data/papers/index.js';
        console.log(JSON.stringify(papers.map(p => ({id:p.id, file:p.source?.file}))));"""
    result = subprocess.run(["node", "--input-type=module", "-e", program], cwd=ROOT,
                            check=True, capture_output=True, encoding="utf-8")
    names = defaultdict(list)
    for paper in json.loads(result.stdout):
        if paper.get("file"):
            names[Path(paper["file"]).name.casefold()].append(paper["id"])
    return names


def drive_queue(papers):
    roots = load(INBOX / "drive_roots_raw.json")
    subfolders = load(INBOX / "drive_subfolders_raw.json")["subfolders"]
    legacy = load(INBOX / "manifest.json")
    old_ids = {r["id"] for rows in [legacy["mathPhysicsDownloads"], legacy["mathPhysicsOlimpiadeRoot"],
                                     *legacy["olimpiadeSubfolders"].values()] for r in rows}
    files, folders = {}, {}
    root_folders = {r["name"]: r["id"] for r in roots["olimpiade"] if r["isFolder"]}
    covered = {root_folders[k] for k in subfolders if k in root_folders}
    groups = [(k, "", rows) for k, rows in roots.items()]
    groups += [("olimpiade", k, rows) for k, rows in subfolders.items()]
    for root, folder, rows in groups:
        for row in rows:
            key, name = row["id"], row["name"]
            location = dict(root=root, folder=folder)
            if row["isFolder"]:
                folders.setdefault(key, dict(id=key, name=name, listed=key in covered, **location))
                continue
            if key in files:
                if location not in files[key]["locations"]:
                    files[key]["locations"].append(location)
                continue
            state, tags = triage(name, folder)
            files[key] = dict(id=key, name=name, locations=[location], triage=state, subjects=tags,
                              inLegacyManifest=key in old_ids, paperNameMatches=papers.get(name.casefold(), []))
    return list(files.values()), list(folders.values())


def document_sections(suffix, stream):
    if suffix == ".pdf":
        from pypdf import PdfReader
        return [page.extract_text() or "" for page in PdfReader(stream).pages]
    ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    with ZipFile(stream) as docx:
        paragraphs = ElementTree.fromstring(docx.read("word/document.xml")).iter(ns + "p")
        return ["\n".join("".join(node.text or "" for node in p.iter(ns + "t")) for p in paragraphs)]


def extract_one(stream, name, location, documents):
    digest = hashlib.file_digest(stream, "sha256").hexdigest()
    if digest in documents:
        documents[digest]["locations"].append(location)
        return
    record = dict(sha256=digest, locations=[location])
    documents[digest] = record
    payload = OUT / "text" / (digest + ".json")
    stream.seek(0)
    try:
        if payload.is_file():
            cached = load(payload)
            if cached["sha256"] != digest:
                raise ValueError("Wrong digest for cached text")
            sections = cached["sections"]
        else:
            sections = document_sections(Path(name).suffix.lower(), stream)
            write(payload, {"sha256": digest, "sections": sections})
        thin = [i for i, s in enumerate(sections, 1) if sum(c.isalnum() for c in s) < 40]
        record.update(sections=len(sections), thinSections=thin,
                      state="review-visual" if thin or not sections else "text-extracted")
        record["text"] = payload.relative_to(OUT).as_posix()
    except (ImportError, ModuleNotFoundError):
        raise
    except Exception as error:
        record.update(state="read-error", error=f"{type(error).__name__}: {error}")


def local_sources():
    documents, deferred = {}, []
    for bucket in ["drive", "immanuel", "cemc", "simcc", "internet"]:
        for path in sorted((INBOX / bucket).rglob("*")):
            if not path.is_file():
                continue
            rel, suffix = path.relative_to(INBOX).as_posix(), path.suffix.lower()
            state, _ = triage(path.name, path.parent.name)
            if state in {"exclude", "out-of-scope"}:
                continue
            if bucket in {"immanuel", "internet"} and suffix != ".zip" and state != "candidate":
                deferred.append(rel)
                continue
            if suffix in {".pdf", ".docx"}:
                with path.open("rb") as stream:
                    extract_one(stream, path.name, rel, documents)
            elif suffix == ".zip":
                try:
                    with ZipFile(path) as archive:
                        for member in archive.infolist():
                            member_state, _ = triage(Path(member.filename).name, str(Path(member.filename).parent))
                            if member.is_dir() or member_state in {"exclude", "out-of-scope"}:
                                continue
                            source = f"{rel}!{member.filename}"
                            if member_state != "candidate":
                                deferred.append(source)
                                continue
                            if Path(member.filename).suffix.lower() in {".pdf", ".docx"} and member.file_size <= 64_000_000:
                                extract_one(io.BytesIO(archive.read(member)), member.filename, source, documents)
                            else:
                                deferred.append(source)
                except (BadZipFile, RuntimeError, OSError) as error:
                    deferred.append(f"{rel} ({type(error).__name__})")
            else:
                deferred.append(rel)
    return list(documents.values()), deferred


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--extract", action="store_true")
    args = parser.parse_args()
    papers = paper_sources()
    files, folders = drive_queue(papers)
    if args.extract:
        documents, deferred = local_sources()
        write(OUT / "local.json", dict(documents=documents, deferred=deferred))
    else:
        documents = load(OUT / "local.json")["documents"] if (OUT / "local.json").is_file() else []
    staged_names = defaultdict(set)
    for doc in documents:
        for location in doc["locations"]:
            name = Path(location.split("!")[-1]).name.casefold()
            staged_names[name].add(doc["sha256"])
    for row in files:
        row["localNameMatches"] = sorted(staged_names.get(row["name"].casefold(), []))
    write(OUT / "drive-queue.json", dict(files=files, folders=folders))
    candidates = [r for r in files if r["triage"] == "candidate"]
    # Shortlist for the next import. Raw titles and provider links stay in the private inbox.
    shortlist = sorted(candidates, key=lambda r: ("tes-masuk" not in r["subjects"], bool(r["paperNameMatches"]),
                                  r["name"].casefold(), r["id"]))
    with tempfile.NamedTemporaryFile("w", dir=OUT, delete=False, encoding="utf-8-sig", newline="") as fp:
        writer = csv.writer(fp)
        writer.writerow(["Nama", "Mapel/jalur", "Folder asal", "Sudah di manifest lama", "Kecocokan nama paket", "Berkas Drive"])
        for row in shortlist:
            # Keep titles inert when the CSV is opened in spreadsheet software.
            name = row["name"]
            if name.lstrip().startswith(("=", "+", "-", "@")):
                name = "'" + name
            writer.writerow([name, ", ".join(row["subjects"]), ", ".join(r["root"] for r in row["locations"]),
                             "ya" if row["inLegacyManifest"] else "tidak", ", ".join(row["paperNameMatches"]),
                             "https://drive.google.com/open?id=" + row["id"]])
    Path(fp.name).replace(OUT / "prioritas-matematika-sains.csv")
    summary = dict(files=len(files), folders=len(folders), foldersWithoutListing=sum(not r["listed"] for r in folders),
                   triage=Counter(r["triage"] for r in files),
                   candidatesOutsideLegacy=sum(not r["inLegacyManifest"] for r in candidates), shortlist=len(shortlist),
                   candidateSubjects=Counter(t for r in candidates for t in r["subjects"]),
                   candidatesWithPaperNameMatch=sum(bool(r["paperNameMatches"]) for r in candidates),
                   candidatesWithLocalNameMatch=sum(bool(r["localNameMatches"]) for r in candidates),
                   localStates=Counter(d["state"] for d in documents))
    write(OUT / "summary.json", summary)
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
