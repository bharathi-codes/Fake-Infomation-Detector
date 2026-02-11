import { useNavigate } from "react-router";
import { Shield, Video, AudioLines, AlertTriangle, CheckSquare } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Video,
      title: "Video Deepfake Detection",
      description: "Advanced AI algorithms analyze facial movements, lighting inconsistencies, and frame-by-frame anomalies to detect manipulated videos.",
    },
    {
      icon: AudioLines,
      title: "Audio Manipulation Detection",
      description: "Detect voice cloning, synthetic speech, and audio forgeries using neural network-based spectral analysis.",
    },
    {
      icon: CheckSquare,
      title: "Fact Check Verification",
      description: "Verify claims and statements using Google's Fact Check Tools API to identify misinformation and validate sources.",
    },
    {
      icon: AlertTriangle,
      title: "Authenticity Score & Risk Alerts",
      description: "Get instant confidence scores and real-time risk assessments with detailed breakdown reports.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-['Poppins',sans-serif]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
        {/* Background gradient effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00F5FF]/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7B61FF]/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-12 h-12 text-[#00F5FF]" />
              <span className="text-2xl font-semibold">DeepTrust AI</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Detect Deepfakes.{" "}
              <span className="text-transparent bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text">
                Protect Digital Truth.
              </span>
            </h1>

            <p className="text-xl text-gray-300">
              AI-powered multimedia authenticity verification system
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/upload")}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-2xl font-semibold text-lg overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10 text-[#0B1120]">Analyze Media Now</span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button
                onClick={() => navigate("/fact-check")}
                className="group relative px-8 py-4 border-2 border-[#00F5FF] rounded-2xl font-semibold text-lg overflow-hidden transition-all hover:scale-105 hover:bg-[#00F5FF]/10"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <CheckSquare className="w-5 h-5" />
                  Fact Check Claims
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right content - AI scanning illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#00F5FF]/30 shadow-2xl shadow-[#00F5FF]/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzA3Mzg0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="AI Technology"
                className="w-full h-[500px] object-cover"
              />
              {/* Scanning overlay effect */}
              <motion.div
                animate={{ y: [0, 500, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-24 bg-gradient-to-b from-transparent via-[#00F5FF]/30 to-transparent"
              />
            </div>

            {/* Floating scan indicator */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-[#0B1120]/90 backdrop-blur-sm border border-[#00F5FF] rounded-2xl px-6 py-3 shadow-lg shadow-[#00F5FF]/50"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#00F5FF] rounded-full animate-pulse" />
                <span className="text-sm font-medium">AI Scanning Active</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Powered by Advanced AI
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/20 backdrop-blur-xl hover:border-[#00F5FF]/50 transition-all duration-300"
              >
                {/* Glassmorphism effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center border border-[#00F5FF]/30 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-[#00F5FF]" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold">{feature.title}</h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl bg-[#00F5FF]/10" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[#00F5FF]/20 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#00F5FF]" />
              <span className="text-xl font-semibold">DeepTrust AI</span>
            </div>

            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#about" className="hover:text-[#00F5FF] transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-[#00F5FF] transition-colors">
                Contact
              </a>
              <a href="#privacy" className="hover:text-[#00F5FF] transition-colors">
                Privacy Policy
              </a>
            </div>

            <p className="text-sm text-gray-500">
              © 2026 DeepTrust AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
