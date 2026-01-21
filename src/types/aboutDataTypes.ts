export interface AboutData {
  _id: string;
  mainTitle: string;
  mainDescription: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  stats: {
    label: string;
    icon: string;
  }[];
  updatedAt: string;
}
