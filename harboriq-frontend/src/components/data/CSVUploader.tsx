"use client";

import { Upload, FileSpreadsheet } from "lucide-react";

import { useState } from "react";

export default function CSVUploader() {
  const [fileName, setFileName] = useState("");

  const [uploaded, setUploaded] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setFileName(file.name);

    setUploaded(true);
  };

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
          <Upload size={26} />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Maritime Dataset Upload
          </h2>

          <p className="text-gray-400 mt-1">
            Upload CSV intelligence datasets for analytics processing.
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <label className="border-2 border-dashed border-white/10 hover:border-cyan-400/40 transition rounded-3xl p-12 flex flex-col items-center justify-center text-center cursor-pointer bg-white/[0.02]">
        <FileSpreadsheet size={48} className="text-cyan-400 mb-6" />

        <h3 className="text-2xl font-semibold mb-3">Upload CSV Dataset</h3>

        <p className="text-gray-400 max-w-md leading-relaxed">
          Import vessel detections, throughput analytics, and maritime
          intelligence observations.
        </p>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {/* Success State */}
      {uploaded && (
        <div className="mt-8 bg-cyan-500/10 border border-cyan-400/20 rounded-2xl p-5">
          <p className="text-cyan-300 font-medium">
            Dataset Uploaded Successfully
          </p>

          <p className="text-gray-400 text-sm mt-2">{fileName}</p>
        </div>
      )}
    </div>
  );
}
