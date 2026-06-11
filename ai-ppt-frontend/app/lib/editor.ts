export type ElementType =
  | "text"
  | "image"
  | "video";

export interface BaseElement {
  id: string;

  type: ElementType;

  x: number;
  y: number;

  width: number;
  height: number;

  rotation?: number;

  styles?: {
    [key: string]: any;
  };
}

export interface TextElement
  extends BaseElement {
  type: "text";

  content: string;
}

export interface ImageElement
  extends BaseElement {
  type: "image";

  src: string;
}

export interface VideoElement
  extends BaseElement {
  type: "video";

  src: string;
}

export type SlideElement =
  | TextElement
  | ImageElement
  | VideoElement;

export interface Slide {
  id: string;

  background?: string;

  elements: SlideElement[];
}