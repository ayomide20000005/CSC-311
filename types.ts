
export interface StudyQuestion {
  id: number;
  title: string;
  content: string[];
  subsections?: {
    title: string;
    content: string;
    items?: string[];
  }[];
  diagramType?: 'triangle' | 'logic' | 'neural' | 'clustering';
}
