import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Shield,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ExternalLink,
  Loader2,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { searchFactChecks, getCredibilityScore, FactCheckClaim } from "../../services/factCheckService";
import { verifyClaimWithTavily, TavilySearchResult } from "../../services/tavilyService";
import { API_CONFIG } from "../../config/api";

export function FactCheck() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [apiKey, setApiKey] = useState(API_CONFIG.google.apiKey);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<FactCheckClaim[]>([]);
  const [tavilyResults, setTavilyResults] = useState<{
    answer: string;
    sources: TavilySearchResult[];
    confidence: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a claim to fact-check");
      return;
    }

    if (!apiKey.trim()) {
      setError("Please enter your Google API key");
      return;
    }

    setIsLoading(true);
    setError(null);
    setTavilyResults(null);
    
    try {
      // Try Google Fact Check first
      const response = await searchFactChecks(query, apiKey, {
        pageSize: 10,
      });
      
      setResults(response.claims || []);
      
      // If no results from Google, try Tavily for research
      if (!response.claims || response.claims.length === 0) {
        if (API_CONFIG.tavily.apiKey) {
          try {
            const tavilyData = await verifyClaimWithTavily(query);
            setTavilyResults(tavilyData);
          } catch (tavilyError) {
            console.error('Tavily error:', tavilyError);
            setError("No fact-checks found for this query. Try:\n• Using more specific claims\n• Rephrasing your query\n• Searching for well-known claims that have been fact-checked");
          }
        } else {
          setError("No fact-checks found for this query. Try:\n• Using more specific claims\n• Rephrasing your query\n• Searching for well-known claims that have been fact-checked");
        }
      }
    } catch (err) {
      setError("Failed to fetch fact-checks. Please check your API key and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const getRatingColor = (rating: string) => {
    const score = getCredibilityScore(rating);
    if (score >= 75) return "#10b981";
    if (score >= 50) return "#fbbf24";
    return "#FF3B3B";
  };

  const getRatingIcon = (rating: string) => {
    const score = getCredibilityScore(rating);
    if (score >= 75) return CheckCircle2;
    if (score >= 50) return AlertCircle;
    return XCircle;
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-['Poppins',sans-serif] p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-[#00F5FF]" />
            <div>
              <h1 className="text-3xl font-bold">Fact Check</h1>
              <p className="text-gray-400">Verify claims with Google Fact Check Tools</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-xl border border-[#00F5FF]/30 hover:bg-[#00F5FF]/10 transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* API Key Input */}
        <div className="bg-[#0D1829] border border-[#00F5FF]/20 rounded-2xl p-6">
          <label className="block text-sm font-medium mb-2">
            Google API Key
            {API_CONFIG.google.apiKey && (
              <span className="ml-2 text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded-full">
                ✓ Pre-configured
              </span>
            )}
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={API_CONFIG.google.apiKey ? "Using configured API key" : "Enter your Google API key with Fact Check Tools API enabled"}
            className="w-full px-4 py-3 bg-[#0B1120] border border-[#00F5FF]/20 rounded-xl focus:outline-none focus:border-[#00F5FF] text-white"
          />
          <p className="mt-2 text-xs text-gray-400">
            {API_CONFIG.google.apiKey ? (
              "API key is configured. You can override it by entering a different key above."
            ) : (
              <>
                Get your API key from{" "}
                <a
                  href="https://console.cloud.google.com/apis/credentials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00F5FF] hover:underline"
                >
                  Google Cloud Console
                </a>
              </>
            )}
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-[#0D1829] border border-[#00F5FF]/20 rounded-2xl p-6">
          <label className="block text-sm font-medium mb-2">Claim to Verify</label>
          <div className="flex gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter a claim or statement to fact-check..."
              className="flex-1 px-4 py-3 bg-[#0B1120] border border-[#00F5FF]/20 rounded-xl focus:outline-none focus:border-[#00F5FF] text-white"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="px-6 py-3 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#00F5FF]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-[#FF3B3B]/10 border border-[#FF3B3B]/30 text-[#FF3B3B]"
          >
            {error}
          </motion.div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              Found {results.length} fact-check{results.length !== 1 ? "s" : ""}
            </h2>

            {results.map((claim, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#0D1829] border border-[#00F5FF]/20 rounded-2xl p-6 space-y-4"
              >
                {/* Claim Text */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">{claim.text}</h3>
                  {claim.claimant && (
                    <p className="text-sm text-gray-400">
                      Claimed by: <span className="text-white">{claim.claimant}</span>
                    </p>
                  )}
                  {claim.claimDate && (
                    <p className="text-sm text-gray-400">
                      Date: {new Date(claim.claimDate).toLocaleDateString()}
                    </p>
                  )}
                </div>

                {/* Reviews */}
                {claim.claimReview && claim.claimReview.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-300">Fact-Check Reviews:</h4>
                    {claim.claimReview.map((review, reviewIdx) => {
                      const RatingIcon = getRatingIcon(review.textualRating);
                      const color = getRatingColor(review.textualRating);

                      return (
                        <div
                          key={reviewIdx}
                          className="bg-[#0B1120] rounded-xl p-4 border border-[#00F5FF]/10"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <RatingIcon className="w-5 h-5" style={{ color }} />
                                <span
                                  className="font-semibold"
                                  style={{ color }}
                                >
                                  {review.textualRating}
                                </span>
                              </div>
                              <p className="text-sm font-medium mb-1">{review.title}</p>
                              <p className="text-xs text-gray-400">
                                by {review.publisher.name}
                                {review.reviewDate && (
                                  <> • {new Date(review.reviewDate).toLocaleDateString()}</>
                                )}
                              </p>
                            </div>
                            <a
                              href={review.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#00F5FF] hover:text-[#7B61FF] transition-colors"
                            >
                              <ExternalLink className="w-5 h-5" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Tavily AI Research Results */}
        {tavilyResults && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[#7B61FF]" />
              <h2 className="text-2xl font-bold">AI Research Results</h2>
              <span className="px-3 py-1 text-xs font-semibold bg-[#7B61FF]/20 text-[#7B61FF] rounded-full">
                Powered by Tavily
              </span>
            </div>

            {/* AI Answer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#7B61FF]/20 to-[#7B61FF]/5 border border-[#7B61FF]/30 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#7B61FF]/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-[#7B61FF]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
                  <p className="text-gray-300 leading-relaxed">{tavilyResults.answer}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="px-3 py-1 rounded-full bg-[#0B1120]/50 border border-[#7B61FF]/30">
                      <span className="text-sm">
                        Confidence: <span className="font-semibold text-[#7B61FF]">{tavilyResults.confidence}%</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sources */}
            {tavilyResults.sources.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Sources</h3>
                {tavilyResults.sources.map((source, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-[#0D1829] border border-[#7B61FF]/20 rounded-xl p-4 hover:border-[#7B61FF]/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1 text-[#7B61FF]">{source.title}</h4>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-2">{source.content}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>Relevance: {Math.round(source.score * 100)}%</span>
                          {source.published_date && (
                            <>
                              <span>•</span>
                              <span>{new Date(source.published_date).toLocaleDateString()}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#7B61FF] hover:text-[#00F5FF] transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
