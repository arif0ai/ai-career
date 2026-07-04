"use client";

import { useState, useRef, useCallback, type FormEvent, type DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, X, Download, AlertCircle, RefreshCw } from "lucide-react";

type DashboardState = "form" | "processing" | "success" | "error";

export default function Dashboard() {
  const [email, setEmail] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [state, setState] = useState<DashboardState>("form");
  const [errorMsg, setErrorMsg] = useState("");
  const [pdfBase64, setPdfBase64] = useState("");
  const [pdfBlobUrl, setPdfBlobUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.type === "text/plain" || droppedFile.name.endsWith(".txt"))) {
      setFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !jobDescription.trim() || !file) return;

    setState("processing");
    setErrorMsg("");

    try {
      const base64Data = await fileToBase64(file);
      // Extract pure base64 after the data URL prefix
      const pureBase64 = base64Data.split(",")[1] || base64Data;
      const fileFormat = file.type === "application/pdf" ? "pdf" : "txt";

      const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

      if (!webhookUrl) {
        // Demo mode: simulate a successful response
        await new Promise((r) => setTimeout(r, 3000));
        // Create a minimal valid PDF for demo
        const demoPdf = "JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKL01lZGlhQm94IFswIDAgMjk3IDQyMF0KPj4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovUmVzb3VyY2VzIDw8Ci9Gb250IDw8Ci9GMSA0IDAgUgo+Pgo+PgovQ29udGVudHMgNSAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1R5cGUxCi9CYXNlRm9udCAvSGVsdmV0aWNhCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9MZW5ndGggNDQKPj4Kc3RyZWFtCkJUCi9GMSAxOCBUZgoxMDAgNzAwIFRkCihBSSBDQVJFRVIgLSBEZW1vIE91dHB1dCkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iago=";

        // In demo mode, just simulate success
        setState("success");
        setPdfBase64(demoPdf);
        return;
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          job_description: jobDescription.trim(),
          resume_file_base64: pureBase64,
          resume_file_format: fileFormat,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate PDF");

      const contentType = response.headers.get("content-type") || "";

      // Check if response is raw PDF by content-type or peek at first bytes
      if (contentType.includes("application/pdf")) {
        // Raw PDF binary — use arrayBuffer to avoid binary corruption
        const arrayBuffer = await response.arrayBuffer();
        const blob = new Blob([arrayBuffer], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        setPdfBlobUrl(url);
        setState("success");
      } else {
        // Text-based response — could be JSON with base64 or raw PDF as text
        const responseText = await response.text();

        if (responseText.trimStart().startsWith("%PDF")) {
          // Raw PDF returned as text — decode safely via Uint8Array
          const encoder = new TextEncoder();
          const uint8 = encoder.encode(responseText);
          const blob = new Blob([uint8], { type: "application/pdf" });
          const url = URL.createObjectURL(blob);
          setPdfBlobUrl(url);
          setState("success");
        } else {
          // Try JSON parsing for {"pdf_base64": "..."} format
          try {
            const data = JSON.parse(responseText);
            if (data.pdf_base64) {
              setState("success");
              setPdfBase64(data.pdf_base64);
            } else {
              throw new Error("Invalid response from server");
            }
          } catch {
            throw new Error("Unexpected response format from server");
          }
        }
      }
    } catch (err) {
      setState("error");
      setErrorMsg(
        err instanceof Error ? err.message : "An unexpected error occurred. Please try again."
      );
    }
  };

  const downloadPdf = () => {
    // If we have a blob URL from raw PDF response
    if (pdfBlobUrl) {
      const link = document.createElement("a");
      link.href = pdfBlobUrl;
      link.download = "AI_Career_Output.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    // If we have base64 from JSON response
    if (!pdfBase64) return;
    const byteCharacters = atob(pdfBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "AI_Career_Output.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tryAgain = () => {
    if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
    setState("form");
    setErrorMsg("");
    setPdfBase64("");
    setPdfBlobUrl("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-24 pb-12 px-4 sm:px-6">
      {/* Dashboard Label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mb-8"
      >
        <h2
          className="text-2xl sm:text-3xl font-bold"
          style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
        >
          <span className="gradient-text">Dashboard</span>
        </h2>
        <p className="text-sm text-[#7da0c4] mt-1">
          Paste the job description, upload your resume, and let AI do the rest.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* ===== FORM STATE ===== */}
        {state === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Email */}
              <div>
                <label className="block text-sm text-[#7da0c4] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-neon"
                  placeholder="you@company.com"
                  required
                />
              </div>

              {/* Job Description */}
              <div>
                <label className="block text-sm text-[#7da0c4] mb-1.5">
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="input-neon resize-none"
                  placeholder="Paste the full job posting here..."
                  rows={8}
                  required
                  style={{ minHeight: 200 }}
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-sm text-[#7da0c4] mb-1.5">
                  Resume Upload
                </label>
                {!file ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`drop-zone cursor-pointer flex flex-col items-center justify-center gap-3 py-12 px-6 text-center ${
                      isDragging ? "dragging" : ""
                    }`}
                  >
                    <Upload className="w-10 h-10 text-[#0ea5e9] opacity-60" />
                    <div>
                      <p className="text-sm font-medium">
                        Drag & drop your resume here
                      </p>
                      <p className="text-xs text-[#7da0c4] mt-1">
                        or click to browse — accepts PDF and TXT
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.txt"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="glass-panel neon-border p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0ea5e9]/20 to-[#06b6d4]/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-[#0ea5e9]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-[#7da0c4]">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="p-1.5 rounded-lg hover:bg-[rgba(14,165,233,0.1)] transition-colors"
                    >
                      <X className="w-4 h-4 text-[#7da0c4]" />
                    </button>
                  </div>
                )}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={!email.trim() || !jobDescription.trim() || !file}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-neon w-full !py-4 text-base font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
                }}
              >
                Generate Report
              </motion.button>
            </form>
          </motion.div>
        )}

        {/* ===== PROCESSING STATE ===== */}
        {state === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-8 py-20"
          >
            {/* 3D Rotating Cube */}
            <div className="cube-container animate-pulse-glow">
              <div className="cube">
                <div className="cube-face cube-face-front" />
                <div className="cube-face cube-face-back" />
                <div className="cube-face cube-face-right" />
                <div className="cube-face cube-face-left" />
                <div className="cube-face cube-face-top" />
                <div className="cube-face cube-face-bottom" />
              </div>
              {/* Orbiting particles */}
              <div className="orbit-particle" style={{ animationDelay: "0s", animationDuration: "2.5s" }} />
              <div className="orbit-particle" style={{ animationDelay: "0.8s", animationDuration: "3s" }} />
              <div className="orbit-particle" style={{ animationDelay: "1.6s", animationDuration: "2.8s" }} />
            </div>

            <div className="text-center">
              <h3
                className="text-xl font-bold mb-2 shimmer-text"
                style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
              >
                Forging your professional career documents...
              </h3>
              <p className="text-sm text-[#7da0c4]">
                Analyzing job requirements and tailoring your resume. This may take a moment.
              </p>
            </div>
          </motion.div>
        )}

        {/* ===== SUCCESS STATE ===== */}
        {state === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-8 py-20 w-full max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0ea5e9]/20 to-[#06b6d4]/10 border border-[#0ea5e9]/30 flex items-center justify-center neon-glow"
            >
              <FileText className="w-10 h-10 text-[#0ea5e9]" />
            </motion.div>

            <div className="text-center">
              <h3
                className="text-2xl font-bold mb-2 gradient-text"
                style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
              >
                Document Ready
              </h3>
              <p className="text-sm text-[#7da0c4]">
                Your tailored cover letter and resume have been generated successfully.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={downloadPdf}
              className="btn-neon !py-4 !px-10 text-base font-bold flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
                boxShadow:
                  "0 0 20px rgba(14, 165, 233, 0.3), 0 0 40px rgba(14, 165, 233, 0.15)",
              }}
            >
              <Download className="w-5 h-5" />
              Download PDF
            </motion.button>

            <button
              onClick={tryAgain}
              className="text-sm text-[#7da0c4] hover:text-[#0ea5e9] transition-colors"
            >
              Create another document
            </button>
          </motion.div>
        )}

        {/* ===== ERROR STATE ===== */}
        {state === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-6 py-20 w-full max-w-md"
          >
            <div className="w-16 h-16 rounded-full bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.3)] flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-[#ef4444]" />
            </div>

            <div className="text-center">
              <h3
                className="text-xl font-bold mb-2 text-[#ef4444]"
                style={{ fontFamily: "var(--font-orbitron), Orbitron, sans-serif" }}
              >
                Something Went Wrong
              </h3>
              <p className="text-sm text-[#7da0c4]">{errorMsg}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={tryAgain}
              className="btn-neon !py-3 !px-8 text-sm flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}