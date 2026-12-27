import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import type { PortfolioItem, WorkCategory } from '../data/portfolioData';

interface UploadWorkModalProps {
  isOpen: boolean;
  editingItem: PortfolioItem | null;
  onClose: () => void;
  onSave: (item: PortfolioItem, isReplacement: boolean) => void;
}

const CATEGORY_OPTIONS: WorkCategory[] = [
  'Documentary',
  'Creator & Viral',
  'Posters & Vertical',
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Could not read file.'));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1280;
        const maxHeight = 1280;
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.src = result;
    };
    reader.onerror = () => reject(new Error('Failed to load image file.'));
    reader.readAsDataURL(file);
  });
}

export const UploadWorkModal: React.FC<UploadWorkModalProps> = ({
  isOpen,
  editingItem,
  onClose,
  onSave,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState<WorkCategory>('Documentary');
  const [aspect, setAspect] = useState<'16:9' | '4:3' | '1:1' | '3:4'>('16:9');
  const [year, setYear] = useState('2026');
  const [brief, setBrief] = useState('');
  const [approach, setApproach] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setTitle(editingItem.title);
      setClient(editingItem.client);
      setCategory(editingItem.category);
      setAspect(editingItem.aspect);
      setYear(editingItem.year);
      setBrief(editingItem.brief);
      setApproach(editingItem.approach);
      setPreviewUrl(editingItem.imageUrl ?? null);
    } else {
      setTitle('');
      setClient('');
      setCategory('Documentary');
      setAspect('16:9');
      setYear('2026');
      setBrief('');
      setApproach('');
      setPreviewUrl(null);
    }
    setErrorMsg(null);
  }, [isOpen, editingItem]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a PNG, JPG, or WebP image file.');
      return;
    }
    setIsProcessing(true);
    setErrorMsg(null);
    try {
      const dataUrl = await compressImageFile(file);
      setPreviewUrl(dataUrl);
      if (!title.trim()) {
        const cleanName = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim();
        if (cleanName) {
          setTitle(cleanName.replace(/\b\w/g, (c) => c.toUpperCase()));
        }
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to process this image.',
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter a project title.');
      return;
    }
    if (!previewUrl) {
      setErrorMsg('Please upload a thumbnail image first.');
      return;
    }

    const updatedItem: PortfolioItem = {
      id: editingItem ? editingItem.id : `custom-${Date.now()}`,
      title: title.trim(),
      client: client.trim() || 'Client Thumbnail',
      category,
      year: year.trim() || '2026',
      aspect,
      featured: editingItem?.featured ?? false,
      artworkKind: 'image',
      imageUrl: previewUrl,
      imageAlt: `${title.trim()} — ${category} by Yuvraj Shinde`,
      objectPosition: aspect === '3:4' ? 'top' : 'center',
      brief:
        brief.trim() ||
        'Custom visual concept designed to capture immediate viewer attention and elevate channel presence.',
      approach:
        approach.trim() ||
        'Balanced composition, strong subject contrast, and crisp typography hierarchy tailored for the target platform.',
      deliverables: editingItem?.deliverables ?? [
        `${aspect} High-Resolution Export`,
        'Color & Contrast Finish',
        'Source Files Available on Request',
      ],
      isCustom: editingItem ? Boolean(editingItem.isCustom) : true,
    };

    onSave(updatedItem, Boolean(editingItem));
    onClose();
  };

  const previewAspectClass =
    aspect === '1:1'
      ? 'aspect-square max-h-[320px] mx-auto'
      : aspect === '3:4'
        ? 'aspect-[3/4] max-h-[340px] mx-auto'
        : aspect === '4:3'
          ? 'aspect-[4/3]'
          : 'aspect-video';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#0F0F13] border border-white/10 rounded-2xl p-6 sm:p-8 animate-lightbox-enter"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3
              id="upload-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]"
            >
              {editingItem ? 'Replace Thumbnail' : 'Add Your Thumbnail'}
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-1">
              Upload an image directly from your device. Changes save in your browser immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              void handleFileSelected(event.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`relative cursor-pointer rounded-xl border border-dashed transition-colors overflow-hidden ${
              isDragging
                ? 'border-[#F2B705] bg-[#F2B705]/5'
                : 'border-white/20 hover:border-[#F2B705]/70 bg-[#08080A]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                void handleFileSelected(event.target.files?.[0]);
                event.target.value = '';
              }}
            />

            {previewUrl ? (
              <div className={`relative w-full ${previewAspectClass}`}>
                <img
                  src={previewUrl}
                  alt="Thumbnail preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-lg bg-[#08080A]/90 border border-white/15 text-xs font-medium text-[#F4F4F5]">
                    Click to choose another image
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-12 px-6 text-center flex flex-col items-center justify-center">
                <ImagePlus className="w-7 h-7 text-[#F2B705] mb-3" strokeWidth={1.6} />
                <p className="text-sm font-medium text-[#F4F4F5]">
                  {isProcessing
                    ? 'Optimizing image...'
                    : 'Drop your thumbnail here, or click to browse'}
                </p>
                <p className="text-xs text-[#71717A] mt-1">
                  PNG, JPG, or WebP · 16:9, 1:1, or 3:4 supported
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="work-title"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Project Title
              </label>
              <input
                id="work-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Tech Documentary Thumbnail"
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705]"
              />
            </div>

            <div>
              <label
                htmlFor="work-client"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Subtitle or Channel
              </label>
              <input
                id="work-client"
                type="text"
                value={client}
                onChange={(event) => setClient(event.target.value)}
                placeholder="e.g. Documentary Thumbnail"
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="work-category"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Category
              </label>
              <select
                id="work-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as WorkCategory)}
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="work-aspect"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Frame Ratio
              </label>
              <select
                id="work-aspect"
                value={aspect}
                onChange={(event) =>
                  setAspect(event.target.value as '16:9' | '4:3' | '1:1' | '3:4')
                }
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
              >
                <option value="16:9">16:9 (YouTube Thumbnail)</option>
                <option value="1:1">1:1 (Showcase Sheet)</option>
                <option value="3:4">3:4 (Vertical Poster)</option>
                <option value="4:3">4:3 (Editorial Card)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="work-year"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Year
              </label>
              <input
                id="work-year"
                type="text"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                placeholder="2026"
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] tabular-nums focus:outline-none focus:border-[#F2B705]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="work-brief"
              className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
            >
              Short Note (Optional)
            </label>
            <textarea
              id="work-brief"
              rows={2}
              value={brief}
              onChange={(event) => setBrief(event.target.value)}
              placeholder="What was the goal or creative idea behind this design?"
              className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705] resize-none"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-red-400" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F4F4F5] text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="py-2.5 px-5 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] disabled:opacity-60 text-[#08080A] text-sm font-semibold transition-colors"
            >
              {editingItem ? 'Save Replacement' : 'Add to Portfolio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
