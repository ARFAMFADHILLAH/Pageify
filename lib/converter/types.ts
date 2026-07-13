export interface ConvertResult {
  uri: string;
  name: string;
  size: number;
  badge: 'WEBP' | 'PDF';
}

export interface ResizeConfig {
  width: number;
  height: number;
}
