'use client';

import React, { useState, useRef, useCallback } from 'react';
import imageCompression from 'browser-image-compression';

interface ImageUploaderProps {
  onFilesReady: (files: File[]) => void;
}

export default function ImageUploader({ onFilesReady }: ImageUploaderProps) {
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const compressAndAdd = useCallback(
    async (rawFiles: File[]) => {
      setCompressing(true);
      const newPreviews: { file: File; url: string }[] = [];

      for (const rawFile of rawFiles) {
        try {
          const compressed = await imageCompression(rawFile, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
          });
          const url = URL.createObjectURL(compressed);
          newPreviews.push({ file: compressed, url });
        } catch {
          // If compression fails, use original
          const url = URL.createObjectURL(rawFile);
          newPreviews.push({ file: rawFile, url });
        }
      }

      setPreviews((prev) => {
        const updated = [...prev, ...newPreviews];
        onFilesReady(updated.map((p) => p.file));
        return updated;
      });
      setCompressing(false);
    },
    [onFilesReady]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      compressAndAdd(Array.from(e.target.files));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) {
      compressAndAdd(Array.from(e.dataTransfer.files));
    }
  };

  const removeImage = (index: number) => {
    setPreviews((prev) => {
      URL.revokeObjectURL(prev[index].url);
      const updated = prev.filter((_, i) => i !== index);
      onFilesReady(updated.map((p) => p.file));
      return updated;
    });
  };

  return (
    <div>
      {/* Drop Zone */}
      <div
        className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="text-4xl mb-3">📸</div>
        <p className="text-sm font-semibold text-slate-700 mb-1">
          คลิกเพื่อเลือกรูปภาพ หรือลากวางไฟล์ที่นี่
        </p>
        <p className="text-xs text-slate-500">
          รองรับไฟล์ JPG, PNG, WebP (รูปจะถูกบีบอัดอัตโนมัติไม่เกิน 1MB)
        </p>
      </div>

      {/* Compressing indicator */}
      {compressing && (
        <div className="flex items-center gap-2 mt-3 text-sm text-blue-600">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          กำลังบีบอัดรูปภาพ...
        </div>
      )}

      {/* Previews */}
      {previews.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
            รูปภาพที่เลือก ({previews.length} รูป)
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {previews.map((p, index) => (
              <div key={index} className="relative group rounded-xl overflow-hidden aspect-square bg-slate-100">
                <img
                  src={p.url}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                  className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                >
                  ✕
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {(p.file.size / 1024).toFixed(0)} KB
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
