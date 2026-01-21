export interface HeroData {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  deviceImage: string;
  appStoreLink: string;
  playStoreLink: string;
}

export interface HeroSlideData {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  deviceImage: string;
  appStoreLink: string;
  playStoreLink: string;
}

export interface CarouselControlProps {
  direction: "prev" | "next";
  onClick: () => void;
}

export interface CarouselIndicatorProps {
  totalSlides: number;
  currentSlide: number;
  onDotClick: (index: number) => void;
}

export interface HeroContentProps {
  data: HeroSlideData;
  isTransitioning: boolean;
}
