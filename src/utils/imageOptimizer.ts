/**
 * Fast Client-Side Image Optimizer
 * Automatically resizes oversized camera/stock images and compresses them before upload
 * so uploads complete in milliseconds on Hostinger Shared Hosting while preserving crisp quality.
 * SVG, ICO, GIF, and small PNG/WebP logos with transparency are preserved cleanly.
 */

export interface OptimizedImageResult {
  file: File;
  originalSize: number;
  optimizedSize: number;
  wasOptimized: boolean;
}

const PASS_THROUGH_EXTS = new Set(['svg', 'ico', 'gif']);

function getFileExt(name: string): string {
  const parts = name.toLowerCase().split('.');
  return parts.length > 1 ? parts[parts.length - 1] : '';
}

function replaceExt(name: string, newExt: string): string {
  const base = name.replace(/\.[^/.]+$/, '') || 'image';
  return `${base}.${newExt}`;
}

export async function optimizeImageForUpload(
  file: File,
  options: {
    maxDimension?: number;
    quality?: number;
    preserveTransparency?: boolean;
  } = {}
): Promise<OptimizedImageResult> {
  const { maxDimension = 1800, quality = 0.84, preserveTransparency = false } = options;
  const ext = getFileExt(file.name);
  const originalSize = file.size;

  // Never rasterize vectors, icons, or animated GIFs
  if (
    PASS_THROUGH_EXTS.has(ext) ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif' ||
    file.type === 'image/x-icon' ||
    file.type === 'image/vnd.microsoft.icon'
  ) {
    return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
  }

  // Skip re-encoding already tiny images (< 180 KB)
  if (originalSize <= 180 * 1024) {
    return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Image decode failed'));
      el.src = objectUrl;
    });
    URL.revokeObjectURL(objectUrl);

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) {
      return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
    }

    const scale = Math.min(1, maxDimension / Math.max(srcW, srcH));
    const targetW = Math.max(1, Math.round(srcW * scale));
    const targetH = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetW, targetH);

    // Choose optimal output format:
    // - Transparent logos / PNGs with preserveTransparency keep WebP (supports alpha) or PNG
    // - Photos encode to WebP (smallest & fastest on modern browsers + Hostinger) or JPEG fallback
    const preferWebp = ext !== 'png' || preserveTransparency;
    let outputMime = preferWebp ? 'image/webp' : 'image/jpeg';
    let outputExt = preferWebp ? 'webp' : 'jpg';

    if (preserveTransparency && (ext === 'png' || file.type === 'image/png')) {
      outputMime = 'image/webp';
      outputExt = 'webp';
    }

    let blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), outputMime, quality)
    );

    // Fallback to JPEG/PNG if browser doesn't support WebP canvas encoding
    if (!blob || blob.type !== outputMime) {
      outputMime = preserveTransparency ? 'image/png' : 'image/jpeg';
      outputExt = preserveTransparency ? 'png' : 'jpg';
      blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), outputMime, quality)
      );
    }

    // Only keep optimized version if it's actually smaller than the original
    if (!blob || blob.size >= originalSize) {
      return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
    }

    const optimizedFile = new File([blob], replaceExt(file.name, outputExt), {
      type: outputMime,
      lastModified: Date.now()
    });

    return {
      file: optimizedFile,
      originalSize,
      optimizedSize: optimizedFile.size,
      wasOptimized: true
    };
  } catch {
    return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
