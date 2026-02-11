import { useNavigate } from "react-router";
import {
  Shield,
  Download,
  Calendar,
  Clock,
  FileText,
  TrendingUp,
  PieChart as PieChartIcon,
  CheckSquare,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export function Report() {
  const navigate = useNavigate();

  // Mock data for charts
  const riskProbabilityData = [
    { frame: "0-10s", probability: 25 },
    { frame: "10-20s", probability: 35 },
    { frame: "20-30s", probability: 45 },
    { frame: "30-40s", probability: 55 },
    { frame: "40-50s", probability: 60 },
    { frame: "50-60s", probability: 65 },
    { frame: "60-70s", probability: 62 },
    { frame: "70-80s", probability: 58 },
  ];

  const confidenceData = [
    { name: "Real Confidence", value: 78, color: "#10b981" },
    { name: "Fake Probability", value: 22, color: "#FF3B3B" },
  ];

  const timestampAnalysis = [
    { time: "00:00-00:15", status: "Clean", score: 95, color: "#10b981" },
    { time: "00:15-00:30", status: "Suspicious", score: 68, color: "#fbbf24" },
    { time: "00:30-00:45", status: "Anomaly", score: 42, color: "#FF3B3B" },
    { time: "00:45-01:00", status: "Suspicious", score: 71, color: "#fbbf24" },
    { time: "01:00-01:15", status: "Clean", score: 89, color: "#10b981" },
  ];

  const reportMetadata = {
    fileName: "sample_video.mp4",
    fileSize: "45.2 MB",
    duration: "1:15",
    resolution: "1920x1080",
    analyzedDate: "Feb 11, 2026",
    analyzedTime: "14:32:18",
    processingTime: "47 seconds",
    overallScore: 78,
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-['Poppins',sans-serif] p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-[#00F5FF]" />
            <div>
              <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
              <p className="text-gray-400">Comprehensive Detection Report</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                alert("PDF report downloaded!");
              }}
              className="group relative px-6 py-3 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-xl font-semibold overflow-hidden hover:scale-105 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-2 text-[#0B1120]">
                <Download className="w-5 h-5" />
                Download PDF
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 rounded-xl border border-[#00F5FF]/30 hover:bg-[#00F5FF]/10 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Report Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-6 h-6 text-[#00F5FF]" />
            <h2 className="text-2xl font-semibold">File Information</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-sm text-gray-400">File Name</p>
              <p className="font-semibold">{reportMetadata.fileName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">File Size</p>
              <p className="font-semibold">{reportMetadata.fileSize}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">Resolution</p>
              <p className="font-semibold">{reportMetadata.resolution}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">Duration</p>
              <p className="font-semibold">{reportMetadata.duration}</p>
            </div>
            <div className="space-y-1 flex items-start gap-2">
              <Calendar className="w-4 h-4 text-[#00F5FF] mt-1" />
              <div>
                <p className="text-sm text-gray-400">Analysis Date</p>
                <p className="font-semibold">{reportMetadata.analyzedDate}</p>
              </div>
            </div>
            <div className="space-y-1 flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#00F5FF] mt-1" />
              <div>
                <p className="text-sm text-gray-400">Analysis Time</p>
                <p className="font-semibold">{reportMetadata.analyzedTime}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">Processing Time</p>
              <p className="font-semibold">{reportMetadata.processingTime}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-400">Overall Score</p>
              <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text">
                {reportMetadata.overallScore}%
              </p>
            </div>
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Line Chart - Risk Probability Over Time */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-[#00F5FF]" />
              <h2 className="text-2xl font-semibold">Risk Probability Timeline</h2>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskProbabilityData}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00F5FF" />
                    <stop offset="100%" stopColor="#7B61FF" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 245, 255, 0.1)" />
                <XAxis
                  dataKey="frame"
                  stroke="#9ca3af"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a2235",
                    border: "1px solid rgba(0, 245, 255, 0.3)",
                    borderRadius: "12px",
                    color: "#ffffff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="probability"
                  stroke="url(#lineGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#00F5FF", r: 5 }}
                  activeDot={{ r: 7, fill: "#7B61FF" }}
                />
              </LineChart>
            </ResponsiveContainer>

            <p className="text-sm text-gray-400 mt-4">
              Shows the fake probability percentage across different segments of the media file.
            </p>
          </motion.div>

          {/* Pie Chart - Real vs Fake Confidence */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <PieChartIcon className="w-6 h-6 text-[#00F5FF]" />
              <h2 className="text-2xl font-semibold">Confidence Distribution</h2>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={confidenceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {confidenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a2235",
                    border: "1px solid rgba(0, 245, 255, 0.3)",
                    borderRadius: "12px",
                    color: "#ffffff",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ color: "#ffffff" }}
                />
              </PieChart>
            </ResponsiveContainer>

            <p className="text-sm text-gray-400 mt-4">
              Overall confidence breakdown between authentic and manipulated content indicators.
            </p>
          </motion.div>
        </div>

        {/* Timestamp Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold mb-6">Timestamp Analysis</h2>

          <div className="space-y-3">
            {timestampAnalysis.map((segment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-5 rounded-2xl bg-[#0B1120]/50 border border-[#00F5FF]/20 hover:border-[#00F5FF]/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
                    <div>
                      <p className="font-semibold">{segment.time}</p>
                      <p className="text-sm text-gray-400">{segment.status}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="w-48 h-2 bg-[#0B1120] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${segment.score}%`,
                          backgroundColor: segment.color,
                        }}
                      />
                    </div>
                    <span className="text-lg font-bold w-12 text-right" style={{ color: segment.color }}>
                      {segment.score}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-[#00F5FF]/5 border border-[#00F5FF]/20">
            <p className="text-sm text-gray-300">
              <strong>Note:</strong> Segments marked as "Anomaly" show higher probability of manipulation.
              Green segments indicate clean frames with high authenticity confidence.
            </p>
          </div>
        </motion.div>

        {/* Fact-Check Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/30 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <CheckSquare className="w-6 h-6 text-[#00F5FF]" />
            <h2 className="text-2xl font-semibold">Content Fact-Check Summary</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="p-6 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Verified Claims</span>
                <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
              </div>
              <p className="text-3xl font-bold text-[#10b981]">0</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#fbbf24]/10 border border-[#fbbf24]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Disputed Claims</span>
                <AlertTriangle className="w-5 h-5 text-[#fbbf24]" />
              </div>
              <p className="text-3xl font-bold text-[#fbbf24]">2</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FF3B3B]/10 border border-[#FF3B3B]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">False Claims</span>
                <AlertTriangle className="w-5 h-5 text-[#FF3B3B]" />
              </div>
              <p className="text-3xl font-bold text-[#FF3B3B]">2</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#7B61FF]/5 border border-[#7B61FF]/20">
            <p className="text-sm text-gray-300">
              <strong>Info:</strong> Fact-check analysis cross-references content claims with verified databases 
              from independent fact-checking organizations. Disputed and false claims suggest potential misinformation.
            </p>
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={() => navigate("/result")}
              className="text-sm text-[#00F5FF] hover:text-[#7B61FF] transition-colors underline"
            >
              View Detailed Fact-Check Results
            </button>
          </div>
        </motion.div>

        {/* Download Report Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-[#00F5FF]/10 to-[#7B61FF]/10 border-2 border-[#00F5FF]/50 backdrop-blur-xl text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">Export Complete Report</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Download a comprehensive PDF report including all analysis data, charts, fact-check results, and detailed
            findings for documentation and review purposes.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => alert("Full PDF report downloaded!")}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-2xl font-semibold overflow-hidden hover:scale-105 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-2 text-[#0B1120]">
                <Download className="w-5 h-5" />
                Download Full Report
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => navigate("/upload")}
              className="px-8 py-4 rounded-2xl border-2 border-[#00F5FF]/50 bg-[#0B1120]/50 hover:bg-[#00F5FF]/20 font-semibold transition-all"
            >
              Analyze New File
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
