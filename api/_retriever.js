/**
 * Re-export retriever katalog & materi agar Vercel Serverless & client/Vitest berbagi satu implementasi.
 */
export {
  tokenizeQuery,
  retrieveCatalogContext,
  retrieveFormulaContext,
  shouldShowRecommendations,
  buildAiSystemInstruction,
  buildFallbackReply,
  isGreetingOrSmallTalk,
  detectReplyLanguage,
  sanitizePromptValue,
  sanitizeUserContext
} from '../src/utils/aiRetriever.js';

export { retrieveContentContext } from '../src/utils/aiContentRetriever.js';
