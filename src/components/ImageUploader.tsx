import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, CheckCircle, AlertCircle, Camera } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
  single?: boolean;
  label?: string;
  showCoverBadge?: boolean;
  compressQuality?: number;
  maxWidth?: number;
  maxHeight?: number;
}

interface UploadingFile {
  id: string;
  name: string;
  originalSize: number;
  compressedSize: number;
  progress: number;
  status: 'compressing' | 'done' | 'error';
  preview?: string;
}

export default function ImageUploader({
  images,
  onImagesChange,
  maxImages = 5,
  single = false,
  label = 'Upload Images',
  showCoverBadge = true,
  compressQuality = 0.7,
  maxWidth = 1200,
  maxHeight = 1200,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectiveMax = single ? 1 : maxImages;

  const compressImage = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let { width, height } = img;

          // Calculate new dimensions while maintaining aspect ratio
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Could not get canvas context'));
            return;
          }

          // Draw with high quality
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to compressed JPEG/WebP
          const compressedDataUrl = canvas.toDataURL('image/webp', compressQuality);
          resolve(compressedDataUrl);
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }, [compressQuality, maxWidth, maxHeight]);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const processFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter(f => f.type.startsWith('image/'));
    const remaining = effectiveMax - images.length;
    const filesToProcess = fileArray.slice(0, remaining);

    if (filesToProcess.length === 0) return;

    for (const file of filesToProcess) {
      const uploadId = `upload-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const uploadingFile: UploadingFile = {
        id: uploadId,
        name: file.name,
        originalSize: file.size,
        compressedSize: 0,
        progress: 0,
        status: 'compressing',
      };

      setUploadingFiles(prev => [...prev, uploadingFile]);

      try {
        // Simulate progress
        setUploadingFiles(prev => prev.map(f => f.id === uploadId ? { ...f, progress: 30 } : f));
        
        const compressed = await compressImage(file);
        
        setUploadingFiles(prev => prev.map(f => f.id === uploadId ? { ...f, progress: 70 } : f));

        // Calculate compressed size (approximate from base64)
        const compressedSize = Math.round((compressed.length * 3) / 4);

        setUploadingFiles(prev => prev.map(f => f.id === uploadId ? {
          ...f,
          progress: 100,
          status: 'done',
          compressedSize,
          preview: compressed,
        } : f));

        // Add to images
        if (single) {
          onImagesChange([compressed]);
        } else {
          onImagesChange([...images, compressed]);
        }

        // Remove from uploading after animation
        setTimeout(() => {
          setUploadingFiles(prev => prev.filter(f => f.id !== uploadId));
        }, 2000);

      } catch {
        setUploadingFiles(prev => prev.map(f => f.id === uploadId ? {
          ...f,
          status: 'error',
          progress: 100,
        } : f));

        setTimeout(() => {
          setUploadingFiles(prev => prev.filter(f => f.id !== uploadId));
        }, 3000);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      e.target.value = '';
    }
  };

  const removeImage = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  const addUrlImage = () => {
    if (urlInput.trim() && images.length < effectiveMax) {
      if (single) {
        onImagesChange([urlInput.trim()]);
      } else {
        onImagesChange([...images, urlInput.trim()]);
      }
      setUrlInput('');
      setShowUrlInput(false);
    }
  };

  const setAsCover = (index: number) => {
    if (index === 0 || single) return;
    const newImages = [...images];
    const [moved] = newImages.splice(index, 1);
    newImages.unshift(moved);
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <Camera className="w-3.5 h-3.5" /> {label}
        </h4>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400 font-medium">
            {images.length}/{effectiveMax}
          </span>
          <button
            type="button"
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="text-[10px] text-amber-600 font-bold hover:text-amber-700 underline"
          >
            {showUrlInput ? 'Hide URL' : 'Paste URL'}
          </button>
        </div>
      </div>

      {/* URL Input */}
      {showUrlInput && (
        <div className="flex gap-2 animate-in">
          <input
            type="text"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addUrlImage()}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-xl text-xs focus:outline-none focus:border-amber-500 transition-colors"
          />
          <button
            type="button"
            onClick={addUrlImage}
            disabled={!urlInput.trim() || images.length >= effectiveMax}
            className="px-4 py-2 bg-amber-500 text-white rounded-xl text-xs font-bold hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Add
          </button>
        </div>
      )}

      {/* Drag & Drop Zone */}
      {images.length < effectiveMax && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? 'border-amber-500 bg-amber-50/50 scale-[1.01] shadow-lg shadow-amber-500/10'
              : 'border-gray-200 hover:border-amber-400 hover:bg-amber-50/20'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple={!single}
            onChange={handleFileSelect}
            className="hidden"
          />
          
          <div className={`transition-transform duration-300 ${isDragging ? 'scale-110' : ''}`}>
            <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl flex items-center justify-center transition-all ${
              isDragging 
                ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-lg' 
                : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-400'
            }`}>
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-gray-600 mb-1">
              {isDragging ? 'Drop images here!' : 'Drag & drop images here'}
            </p>
            <p className="text-[10px] text-gray-400 mb-3">
              or click to browse • JPG, PNG, WebP
            </p>
            <div className="flex items-center justify-center gap-4 text-[9px] text-gray-400">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-400" />
                Auto Compress
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-400" />
                Max {formatSize(maxWidth * maxHeight * 4)}
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-400" />
                {Math.round(compressQuality * 100)}% Quality
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Uploading Progress */}
      {uploadingFiles.length > 0 && (
        <div className="space-y-2">
          {uploadingFiles.map(file => (
            <div key={file.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              file.status === 'done' 
                ? 'bg-green-50 border-green-200' 
                : file.status === 'error'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-blue-50 border-blue-200'
            }`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                file.status === 'done' 
                  ? 'bg-green-100' 
                  : file.status === 'error'
                    ? 'bg-red-100'
                    : 'bg-blue-100'
              }`}>
                {file.status === 'compressing' ? (
                  <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                ) : file.status === 'done' ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-500" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[10px] font-bold text-gray-700 truncate">{file.name}</p>
                  <span className="text-[9px] text-gray-400 ml-2 flex-shrink-0">
                    {file.status === 'done' 
                      ? `${formatSize(file.originalSize)} → ${formatSize(file.compressedSize)} (${Math.round((1 - file.compressedSize / file.originalSize) * 100)}% saved)`
                      : file.status === 'error' 
                        ? 'Failed'
                        : 'Compressing...'
                    }
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      file.status === 'done' ? 'bg-green-500' : file.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${file.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className={`grid gap-3 ${single ? 'grid-cols-1' : 'grid-cols-3 sm:grid-cols-4'}`}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group rounded-xl overflow-hidden border-2 transition-all cursor-pointer hover:shadow-lg ${
                i === 0 && showCoverBadge && !single 
                  ? 'border-amber-400 shadow-md shadow-amber-500/10 col-span-2 row-span-2' 
                  : 'border-gray-200 hover:border-amber-300'
              }`}
              onClick={() => !single && i !== 0 && setAsCover(i)}
            >
              <div className={`${i === 0 && showCoverBadge && !single ? 'aspect-square' : 'aspect-square'}`}>
                <img
                  src={img}
                  alt={`Image ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="#f3f4f6" width="200" height="200"/><text x="100" y="100" text-anchor="middle" fill="#9ca3af" font-size="14" font-family="sans-serif">No Image</text></svg>`);
                  }}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

              {/* Cover Badge */}
              {i === 0 && showCoverBadge && !single && (
                <span className="absolute top-2 left-2 text-[8px] font-black px-2 py-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg shadow-lg tracking-wider uppercase">
                  ★ Cover
                </span>
              )}

              {/* Set as Cover Hint */}
              {i !== 0 && !single && (
                <span className="absolute bottom-2 left-2 text-[8px] font-bold px-2 py-1 bg-white/90 text-gray-600 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow">
                  Set as cover
                </span>
              )}

              {/* Image number */}
              <span className="absolute top-2 right-8 text-[8px] font-bold px-1.5 py-0.5 bg-black/40 text-white rounded opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm">
                {i + 1}/{images.length}
              </span>

              {/* Remove Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(i);
                }}
                className="absolute top-2 right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg transform group-hover:scale-100 scale-75"
              >
                <X className="w-3 h-3" />
              </button>

              {/* Compressed indicator */}
              {img.startsWith('data:') && (
                <span className="absolute bottom-2 right-2 text-[7px] font-bold px-1.5 py-0.5 bg-green-500/90 text-white rounded opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm flex items-center gap-0.5">
                  <CheckCircle className="w-2.5 h-2.5" /> Compressed
                </span>
              )}
            </div>
          ))}

          {/* Add More Placeholder */}
          {!single && images.length < effectiveMax && images.length > 0 && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 text-gray-400 hover:border-amber-400 hover:text-amber-500 hover:bg-amber-50/30 transition-all"
            >
              <ImageIcon className="w-5 h-5" />
              <span className="text-[9px] font-bold">Add More</span>
            </button>
          )}
        </div>
      )}

      {/* Hidden file input for add more */}
      {images.length > 0 && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple={!single}
          onChange={handleFileSelect}
          className="hidden"
        />
      )}
    </div>
  );
}
