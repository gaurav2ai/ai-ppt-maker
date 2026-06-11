export type BackgroundType =
  | "dark"
  | "solid"
  | "gradient"
  | "image"
  | "video";

export type Slide = {
  id: string;

  title: string;

  content: string;

  image?: string;

  points: string[];

  // TEXT
  textColor?: string;
  titleColor?: string;

  // TYPOGRAPHY
  fontSize?: number;
  titleSize?: number;
  fontFamily?: string;
  fontWeight?: string;

  textAlign?:
    | "left"
    | "center"
    | "right";

  // BACKGROUND SYSTEM
  backgroundType?: BackgroundType;

  backgroundColor?: string;

  backgroundImage?: string;

  backgroundVideo?: string;

  gradientFrom?: string;

  gradientTo?: string;

  gradientDirection?: string;

  // IMAGE STYLING
  imageRadius?: number;

  imageOpacity?: number;
};

export type ThemeType =
  | "modern"
  | "dark"
  | "startup"
  | "minimal";

export type LayoutType =
  | "split"
  | "hero"
  | "centered";

export interface ThemeConfig {
  bg: string;
  text: string;
  sub: string;
  accent: string;
  card: string;
  border: string;
}