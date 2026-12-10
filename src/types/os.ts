export type WindowId =
  | 'about'
  | 'projects'
  | 'browser'
  | 'camera'
  | 'secret'
  | 'contact';

export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  rect: WindowRect;
  accent: 'tangerine' | 'lemon' | 'bubblegum';
}

export type ProjectCategory = 'all' | 'editorial' | 'web' | 'pr';

export interface CaseStudy {
  id: string;
  code: string;
  fileName: string;
  title: string;
  client: string;
  period: string;
  category: Exclude<ProjectCategory, 'all'>;
  browserPath: string;
  headlineMetric: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  image: string;
  imageCaption: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  organisation: string;
  location: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  fileName: string;
  title: string;
  category: string;
  year: string;
  src: string;
  caption: string;
  linkedProjectId?: string;
}

export interface PopupAdItem {
  id: string;
  variant: 'lemon' | 'tangerine' | 'bubblegum';
  title: string;
  headline: string;
  body: string;
  ctaLabel: string;
  actionType: 'contact' | 'projects' | 'case-study-01' | 'case-study-04' | 'case-study-05';
  position: { x: number; y: number };
}
