"use client";

import { useState } from "react";
import { Upload, Loader2, CheckCircle2 } from "lucide-react";

import { authFetch } from "@/lib/auth";

import Image from "next/image";

export default function DetectionsPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  // Handle Image Selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setSelectedImage(file);

      setPreview(URL.createObjectURL(file));

      setResultImage(null);
    }
  };

  // Upload Image
  const handleUpload = async () => {
    if (!selectedImage) return;

    setLoading(true);

    const formData = new FormData();

    formData.append("file", selectedImage);

    try {
      const response = await authFetch("/detect", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      // Set Result Image
      setResultImage(`http://127.0.0.1:8000${data.result_image}`);

      // Set Detection Data
    } catch (error) {
      console.error("Upload failed:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-10">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold tracking-tight">
          HarborIQ Maritime Surveillance
        </h1>

        <p className="text-gray-400 text-lg mt-4 max-w-3xl leading-relaxed">
          AI-powered maritime intelligence platform for vessel detection using
          YOLO-based satellite image analysis.
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-[#050816] border border-gray-800 rounded-3xl p-8 shadow-2xl">
        <div className="max-w-3xl mx-auto">
          {/* Upload Box */}
          <label className="border-2 border-dashed border-blue-900 hover:border-blue-500 transition-all duration-300 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer">
            <Upload className="w-14 h-14 text-blue-400 mb-5" />

            <h2 className="text-3xl font-semibold">Upload Maritime Image</h2>

            <p className="text-gray-500 mt-3">PNG, JPG, JPEG supported</p>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          {/* Detect Button */}
          {preview && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleUpload}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-10 py-5 rounded-2xl text-lg font-semibold flex items-center gap-3 shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Detecting Vessels...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Run Vessel Detection
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {resultImage && (
        <div className="mt-12">
          {/* Image Results */}
          <div className="bg-[#050816] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-4xl font-bold mb-10">Detection Results</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Original */}
              <div>
                <h3 className="text-2xl font-semibold text-blue-400 mb-5">
                  Original Image
                </h3>

                <div className="relative w-full h-[500px] rounded-3xl overflow-hidden border border-gray-800">
                  <Image
                    src={preview!}
                    alt="Original"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>

              {/* Detection */}
              <div>
                <h3 className="text-2xl font-semibold text-green-400 mb-5">
                  AI Detection Output
                </h3>

                <div className="relative w-full h-[500px] rounded-3xl overflow-hidden border border-gray-800">
                  {resultImage && (
                    <Image
                      src={resultImage}
                      alt="Detection Result"
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
