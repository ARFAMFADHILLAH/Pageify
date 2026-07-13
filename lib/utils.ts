export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 KB';
  return (bytes / 1024).toFixed(0) + ' KB';
}

export function formatFileSize(size: number): string {
  if (size < 1024) return size + ' B';
  if (size < 1024 * 1024) return (size / 1024).toFixed(0) + ' KB';
  return (size / (1024 * 1024)).toFixed(1) + ' MB';
}
