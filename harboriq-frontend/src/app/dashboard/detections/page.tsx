"use client";

import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import Image from "next/image";

export default function DetectionsPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResultImage(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await fetch("http://127.0.0.1:8000/detect", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setResultImage(data.result_image);
    } catch (error) {
      console.error("Upload failed:", error);
    }

    setLoading(false);
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Vessel Detection Intelligence
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Upload satellite or maritime imagery for AI-powered vessel detection
          using HarborIQ intelligence.
        </p>
      </div>

      {/* Upload Section */}
      <div className="border border-gray-800 rounded-3xl p-8 bg-[#050816]">
        <div className="max-w-2xl mx-auto">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-900 rounded-2xl p-10 cursor-pointer hover:border-blue-500 transition-all duration-300">
            <Upload className="w-12 h-12 mb-4 text-blue-400" />

            <span className="text-2xl font-semibold text-white">
              Click to Upload Image
            </span>

            <span className="text-gray-500 mt-2">PNG, JPG, JPEG</span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          {selectedImage && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleUpload}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-2xl flex items-center gap-3 text-lg font-medium text-white"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" />
                    Detecting...
                  </>
                ) : (
                  "Run Vessel Detection"
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {preview && resultImage && (
        <div className="border border-gray-800 rounded-3xl p-6 bg-[#050816]">
          <h2 className="text-3xl font-bold mb-8 text-white">
            Detection Results
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Original Image */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Original Image
              </h3>

              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-gray-800">
                <Image
                  src={preview}
                  alt="Original"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Detection Result */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-green-400">
                Detection Result
              </h3>

              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-gray-800">
                <Image
                  src={`http://127.0.0.1:8000${resultImage}`}
                  alt="Detection Result"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
