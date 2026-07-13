export interface FileItem {
  id: string;
  name: string;
  size: number;
  uri: string;
}

export interface ResizeConfig {
  width: number;
  height: number;
}

export interface ResultItem {
  id: string;
  name: string;
  size: string;
  badge: 'WEBP' | 'PDF';
  uri: string;
}

export type ConversionFormat = 'webp' | 'pdf';
export type PdfMode = 'single' | 'merge';
