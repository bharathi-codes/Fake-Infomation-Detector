import { useState } from "react";
import { useNavigate } from "react-router";
import {
  LayoutDashboard,
  Upload as UploadIcon,
  FileText,
  Settings,
  Shield,
  FileVideo,
  FileAudio,
  FileImage,
  Sparkles,
  CheckSquare,
} from "lucide-react";
import { motion } from "motion/react";

export function UploadDashboard() {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; type: string } | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setUploadedFile({ name: file.name, type: file.type });
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleAnalyze = () => {
    navigate("/result");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: UploadIcon, label: "Upload", path: "/upload", active: true },
    { icon: CheckSquare, label: "Fact Check", path: "/fact-check" },
    { icon: FileText, label: "Reports", path: "/report" },
    { icon: Settings, label: "Settings", path: "#" },
  ];

  const fileTypes = [
    { icon: FileVideo, format: "MP4", color: "#00F5FF" },
    { icon: FileAudio, format: "WAV", color: "#7B61FF" },
    { icon: FileImage, format: "JPG", color: "#10b981" },
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-['Poppins',sans-serif] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0B1120]/95 border-r border-[#00F5FF]/20 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-12">
          <Shield className="w-10 h-10 text-[#00F5FF]" />
          <div>
            <h2 className="text-xl font-semibold">DeepTrust AI</h2>
            <p className="text-xs text-gray-400">Detection System</p>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => item.path !== "#" && navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active
                  ? "bg-gradient-to-r from-[#00F5FF]/20 to-[#7B61FF]/20 border border-[#00F5FF]/50 text-white shadow-lg shadow-[#00F5FF]/20"
                  : "text-gray-400 hover:bg-[#1a2235]/50 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-[#00F5FF]/20">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#1a2235]/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#7B61FF] flex items-center justify-center text-sm font-semibold">
              U
            </div>
            <div>
              <p className="text-sm font-medium">User Account</p>
              <p className="text-xs text-gray-400">Premium Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold mb-2">Upload Media</h1>
            <p className="text-gray-400">Upload video, audio, or image files for deepfake analysis</p>
          </div>

          {/* Upload Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`relative rounded-3xl p-12 border-2 border-dashed transition-all ${
              dragActive
                ? "border-[#00F5FF] bg-[#00F5FF]/5 shadow-2xl shadow-[#00F5FF]/30"
                : "border-[#00F5FF]/30 bg-[#1a2235]/30"
            } backdrop-blur-xl`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#00F5FF]/20 via-[#7B61FF]/20 to-[#00F5FF]/20 blur-xl opacity-50" />

            <div className="relative z-10 flex flex-col items-center justify-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center border border-[#00F5FF]/50">
                <UploadIcon className="w-10 h-10 text-[#00F5FF]" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2">
                  Drag & Drop Your File Here
                </h3>
                <p className="text-gray-400">or click to browse</p>
              </div>

              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept="video/*,audio/*,image/*"
                onChange={handleFileInput}
              />
              <label
                htmlFor="file-upload"
                className="px-8 py-3 bg-gradient-to-r from-[#00F5FF]/20 to-[#7B61FF]/20 border border-[#00F5FF]/50 rounded-xl font-medium cursor-pointer hover:scale-105 transition-transform"
              >
                Browse Files
              </label>

              {/* File format icons */}
              <div className="flex gap-6 mt-4">
                {fileTypes.map((type, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0B1120]/50 border border-[#00F5FF]/20"
                  >
                    <type.icon className="w-8 h-8" style={{ color: type.color }} />
                    <span className="text-xs text-gray-400">{type.format}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Upload Progress */}
          {isUploading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="rounded-2xl bg-[#1a2235]/50 border border-[#00F5FF]/20 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Uploading...</span>
                <span className="text-sm text-[#00F5FF]">{uploadProgress}%</span>
              </div>
              <div className="h-2 bg-[#0B1120] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  className="h-full bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] shadow-lg shadow-[#00F5FF]/50"
                />
              </div>
            </motion.div>
          )}

          {/* File Preview */}
          {uploadedFile && !isUploading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-[#1a2235]/50 border border-[#00F5FF]/30 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center border border-[#00F5FF]/50">
                    {uploadedFile.type.includes("video") && (
                      <FileVideo className="w-8 h-8 text-[#00F5FF]" />
                    )}
                    {uploadedFile.type.includes("audio") && (
                      <FileAudio className="w-8 h-8 text-[#7B61FF]" />
                    )}
                    {uploadedFile.type.includes("image") && (
                      <FileImage className="w-8 h-8 text-[#10b981]" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-400">Ready for analysis</p>
                  </div>
                </div>

                <button
                  onClick={handleAnalyze}
                  className="group relative px-8 py-3 bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] rounded-xl font-semibold overflow-hidden hover:scale-105 transition-transform"
                >
                  <span className="relative z-10 flex items-center gap-2 text-[#0B1120]">
                    <Sparkles className="w-5 h-5" />
                    Analyze
                  </span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#00F5FF]/20 backdrop-blur-xl">
              <h3 className="text-lg font-semibold mb-2">Supported Formats</h3>
              <p className="text-sm text-gray-400">
                Video: MP4, AVI, MOV, MKV • Audio: WAV, MP3, FLAC • Image: JPG, PNG, WEBP
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#7B61FF]/20 backdrop-blur-xl">
              <h3 className="text-lg font-semibold mb-2">Analysis Time</h3>
              <p className="text-sm text-gray-400">
                Typical analysis takes 30-90 seconds depending on file size and complexity
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a2235]/80 to-[#0B1120]/50 border border-[#10b981]/20 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-2">
                <CheckSquare className="w-5 h-5 text-[#10b981]" />
                <h3 className="text-lg font-semibold">Fact-Check Included</h3>
              </div>
              <p className="text-sm text-gray-400">
                Analysis includes automatic fact-checking of claims found in your media content
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
