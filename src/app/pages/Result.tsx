import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  Download,
  RotateCcw,
  Scan,
  Eye,
  Activity,
  CheckSquare,
  XCircle,
  ExternalLink,
  Loader2,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { searchFactChecks, getCredibilityScore, FactCheckClaim } from "../../services/factCheckService";
import { verifyClaimWithTavily, TavilySearchResult } from "../../services/tavilyService";
import { API_CONFIG } from "../../config/api";

export function Result() {
  const navigate = useNavigate();
  const [factCheckResults, setFactCheckResults] = useState<FactCheckClaim[]>([]);
  const [tavilyResults, setTavilyResults] = useState<Array<{
    claim: string;
    answer: string;
    sources: TavilySearchResult[];
    confidence: number;
  }>>([]);
  const [isLoadingFactChecks, setIsLoadingFactChecks] = useState(true);
  const [factCheckError, setFactCheckError] = useState<string | null>(null);

  // Mock analysis data
  const authenticityScore = 78;
  const riskLevel = authenticityScore >= 80 ? "Low" : authenticityScore >= 50 ? "Medium" : "High";
  const isFake = authenticityScore < 70;

  // Mock extracted claims from the analyzed media
  const extractedClaims = [
    "Climate change is a hoax",
    "COVID-19 vaccines are dangerous",
  ];

  const analysisBreakdown = [
    {
      title: "Face Inconsistency",
      score: 72,
      status: "warning",
      icon: Scan,
      description: "Minor facial boundary artifacts detected",
    },
    {
      title: "Lip Sync Detection",
      score: 85,
      status: "good",
      icon: Eye,
      description: "Natural lip movements aligned with audio",
    },
    {
      title: "Pixel Artifact Analysis",
      score: 76,
      status: "warning",
      icon: Activity,
      description: "Some compression inconsistencies found",
    },
    {
      title: "Content Fact-Check",
      score: (factCheckResults.length > 0 || tavilyResults.length > 0) ? 60 : 0,
      status: (factCheckResults.length > 0 || tavilyResults.length > 0) ? "warning" : "unknown",
      icon: CheckSquare,
      description: factCheckResults.length > 0 
        ? `${factCheckResults.length} claim(s) found in fact-check databases`
        : tavilyResults.length > 0
        ? `${tavilyResults.length} claim(s) analyzed with AI research`
        : "Analyzing content for verifiable claims...",
    },
  ];

  // Fetch fact-checks for extracted claims
  useEffect(() => {
    const checkFacts = async () => {
      if (!API_CONFIG.google.apiKey) {
        setFactCheckError("API key not configured");
        setIsLoadingFactChecks(false);
        return;
      }

      setIsLoadingFactChecks(true);
      const allClaims: FactCheckClaim[] = [];
      const tavilyData: Array<{
        claim: string;
        answer: string;
        sources: TavilySearchResult[];
        confidence: number;
      }> = [];

      try {
        // Check each extracted claim
        for (const claim of extractedClaims) {
          const response = await searchFactChecks(claim, API_CONFIG.google.apiKey, {
            pageSize: 3,
          });
          if (response.claims && response.claims.length > 0) {
            allClaims.push(...response.claims);
          } else if (API_CONFIG.tavily.apiKey) {
            // Use Tavily as fallback when Google Fact Check has no results
            try {
              const tavilyResult = await verifyClaimWithTavily(claim);
              tavilyData.push(tavilyResult);
            } catch (error) {
              console.error("Error fetching Tavily data for claim:", claim, error);
            }
          }
        }
        setFactCheckResults(allClaims);
        setTavilyResults(tavilyData);
      } catch (error) {
        console.error("Error fetching fact checks:", error);
        setFactCheckError("Failed to fetch fact-check data");
      } finally {
        setIsLoadingFactChecks(false);
      }
    };

    checkFacts();
  }, []);

  const getRiskColor = () => {
    if (riskLevel === "Low") return "#10b981";
    if (riskLevel === "Medium") return "#fbbf24";
    return "#FF3B3B";
  };

  const getRiskBg = () => {
    if (riskLevel === "Low") return "from-[#10b981]/20 to-[#10b981]/5";
    if (riskLevel === "Medium") return "from-[#fbbf24]/20 to-[#fbbf24]/5";
    return "from-[#FF3B3B]/20 to-[#FF3B3B]/5";
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-['Poppins',sans-serif] p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-[#00F5FF]" />
            <div>
              <h1 className="text-3xl font-bold">Analysis Results</h1>
              <p className="text-gray-400">DeepTrust AI Detection Report</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-xl border border-[#00F5FF]/30 hover:bg-[#00F5FF]/10 transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* Warning Alert Banner */}
        {isFake && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF3B3B]/5 border-2 border-[#FF3B3B]/50 backdrop-blur-xl flex items-start gap-4"
          >
            <AlertTriangle className="w-8 h-8 text-[#FF3B3B] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2 text-[#FF3B3B]">
                High Probability of Manipulation Detected
              </h3>
              <p className="text-gray-300">
                Our AI has detected significant anomalies suggesting this media may be manipulated
                or synthetically generated. Please review the detailed breakdown below.
              </p>
            </div>
          </motion.div>
        )}

        {/* Main Results Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Authenticity Score Meter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00F5FF]/10 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-8">Authenticity Score</h2>

              <div className="flex flex-col items-center justify-center py-8">
                {/* Circular Progress */}
                <div className="relative w-64 h-64">
                  <svg className="transform -rotate-90 w-64 h-64">
                    <circle
                      cx="128"
                      cy="128"
                      r="112"
                      stroke="rgba(0, 245, 255, 0.1)"
                      strokeWidth="16"
                      fill="none"
                    />
                    <motion.circle
                      cx="128"
                      cy="128"
                      r="112"
                      stroke="url(#gradient)"
                      strokeWidth="16"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 112}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 112 }}
                      animate={{
                        strokeDashoffset: 2 * Math.PI * 112 * (1 - authenticityScore / 100),
                      }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00F5FF" />
                        <stop offset="100%" stopColor="#7B61FF" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="text-6xl font-bold text-transparent bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text"
                    >
                      {authenticityScore}%
                    </motion.div>
                    <p className="text-gray-400 mt-2">Confidence Score</p>
                  </div>
                </div>

                <p className="text-center text-gray-300 mt-6 max-w-md">
                  This score represents the AI's confidence that the media is authentic and
                  unmanipulated based on multiple detection algorithms.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Risk Level Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`p-8 rounded-3xl bg-gradient-to-br ${getRiskBg()} border-2 backdrop-blur-xl relative overflow-hidden`}
            style={{ borderColor: getRiskColor() }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px]" style={{ backgroundColor: getRiskColor(), opacity: 0.3 }} />

            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-6">Risk Level</h2>

              <div className="flex flex-col items-center justify-center py-8">
                {riskLevel === "Low" && (
                  <CheckCircle2 className="w-20 h-20 mb-4" style={{ color: getRiskColor() }} />
                )}
                {riskLevel === "Medium" && (
                  <AlertTriangle className="w-20 h-20 mb-4" style={{ color: getRiskColor() }} />
                )}
                {riskLevel === "High" && (
                  <AlertTriangle className="w-20 h-20 mb-4" style={{ color: getRiskColor() }} />
                )}

                <div
                  className="text-4xl font-bold mb-2"
                  style={{ color: getRiskColor() }}
                >
                  {riskLevel}
                </div>
                <div
                  className="px-6 py-2 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: `${getRiskColor()}20`,
                    color: getRiskColor(),
                  }}
                >
                  Risk Assessment
                </div>

                <p className="text-center text-gray-400 mt-6 text-sm">
                  {riskLevel === "Low" && "Media appears authentic with minimal manipulation indicators"}
                  {riskLevel === "Medium" && "Some suspicious patterns detected, exercise caution"}
                  {riskLevel === "High" && "Strong indicators of manipulation or synthetic generation"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Analysis Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold mb-6">AI Analysis Breakdown</h2>

          <div className="space-y-4">
            {analysisBreakdown.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-2xl bg-[#0B1120]/50 border border-[#00F5FF]/20 hover:border-[#00F5FF]/40 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center border border-[#00F5FF]/30 flex-shrink-0">
                    <item.icon className="w-6 h-6 text-[#00F5FF]" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text">
                        {item.score}%
                      </span>
                    </div>

                    <div className="h-2 bg-[#0B1120] rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-[#00F5FF] to-[#7B61FF]"
                      />
                    </div>

                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Fact-Check Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <CheckSquare className="w-8 h-8 text-[#00F5FF]" />
              <h2 className="text-2xl font-semibold">Content Fact-Check Analysis</h2>
            </div>
            <button
              onClick={() => navigate("/fact-check")}
              className="text-sm px-4 py-2 rounded-xl border border-[#00F5FF]/30 hover:bg-[#00F5FF]/10 transition-colors"
            >
              View Full Fact-Check Tool
            </button>
          </div>

          {isLoadingFactChecks ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-[#00F5FF] animate-spin" />
              <span className="ml-3 text-gray-400">Analyzing content claims...</span>
            </div>
          ) : factCheckError ? (
            <div className="p-6 rounded-2xl bg-[#FF3B3B]/10 border border-[#FF3B3B]/30 text-[#FF3B3B]">
              <p>{factCheckError}</p>
              <p className="text-sm mt-2 text-gray-400">Configure your API key to enable fact-checking</p>
            </div>
          ) : factCheckResults.length === 0 && tavilyResults.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/30">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#10b981]" />
                <div>
                  <p className="text-[#10b981] font-semibold">No Disputed Claims Found</p>
                  <p className="text-sm text-gray-400 mt-1">The content doesn′t appear to contain claims found in fact-check databases</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#fbbf24]/10 border border-[#fbbf24]/30">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-[#fbbf24]" />
                  <div>
                    <p className="text-[#fbbf24] font-semibold">Disputed Claims Detected</p>
                    <p className="text-sm text-gray-400 mt-1">
                      Found {factCheckResults.length} claim(s) that have been fact-checked by independent organizations
                    </p>
                  </div>
                </div>
              </div>

              {factCheckResults.map((claim, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0B1120]/50 border border-[#00F5FF]/20"
                >
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-2">{claim.text}</h3>
                    {claim.claimant && (
                      <p className="text-sm text-gray-400">
                        Claimed by: <span className="text-white">{claim.claimant}</span>
                      </p>
                    )}
                  </div>

                  {claim.claimReview && claim.claimReview.length > 0 && (
                    <div className="space-y-3">
                      {claim.claimReview.slice(0, 2).map((review, reviewIdx) => {
                        const score = getCredibilityScore(review.textualRating);
                        const color = score >= 75 ? "#10b981" : score >= 50 ? "#fbbf24" : "#FF3B3B";
                        const Icon = score >= 75 ? CheckCircle2 : score >= 50 ? AlertTriangle : XCircle;

                        return (
                          <div
                            key={reviewIdx}
                            className="bg-[#0D1829] rounded-xl p-4 border border-[#00F5FF]/10"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Icon className="w-5 h-5" style={{ color }} />
                                  <span className="font-semibold" style={{ color }}>
                                    {review.textualRating}
                                  </span>
                                </div>
                                <p className="text-sm mb-1">{review.title}</p>
                                <p className="text-xs text-gray-400">by {review.publisher.name}</p>
                              </div>
                              <a
                                href={review.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#00F5FF] hover:text-[#7B61FF] transition-colors flex-shrink-0"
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
          {tavilyResults.length > 0 && (
            <div className="space-y-4 mt-6">
              <div className="p-4 rounded-xl bg-[#7B61FF]/10 border border-[#7B61FF]/30">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[#7B61FF]" />
                  <div>
                    <p className="text-[#7B61FF] font-semibold">AI Research Analysis</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {tavilyResults.length} claim(s) analyzed using advanced AI research
                    </p>
                  </div>
                </div>
              </div>

              {tavilyResults.map((result, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + idx * 0.1 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-[#7B61FF]/20 to-[#7B61FF]/5 border border-[#7B61FF]/30"
                >
                  <h4 className="text-lg font-semibold mb-3 text-[#7B61FF]">"{result.claim}"</h4>
                  <p className="text-gray-300 mb-4 leading-relaxed">{result.answer}</p>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="px-3 py-1 rounded-full bg-[#0B1120]/50 border border-[#7B61FF]/30">
                      <span className="text-sm">
                        Confidence: <span className="font-semibold text-[#7B61FF]">{result.confidence}%</span>
                      </span>
                    </div>
                  </div>

                  {result.sources.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-400">Top Sources:</p>
                      {result.sources.slice(0, 2).map((source, srcIdx) => (
                        <div
                          key={srcIdx}
                          className="bg-[#0B1120]/50 rounded-xl p-3 border border-[#7B61FF]/10"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <p className="text-sm font-medium text-[#7B61FF] mb-1">{source.title}</p>
                              <p className="text-xs text-gray-400 line-clamp-2">{source.content}</p>
                            </div>
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#7B61FF] hover:text-[#00F5FF] transition-colors flex-shrink-0"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate("/report")}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-2xl font-semibold overflow-hidden hover:scale-105 transition-transform"
          >
            <span className="relative z-10 flex items-center gap-2 text-[#0B1120]">
              <Download className="w-5 h-5" />
              Download Report
            </span>
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={() => navigate("/upload")}
            className="px-8 py-4 rounded-2xl border-2 border-[#00F5FF]/50 bg-[#00F5FF]/10 hover:bg-[#00F5FF]/20 font-semibold transition-all hover:scale-105 flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Analyze Another File
          </button>
        </div>
      </div>
    </div>
  );
}
