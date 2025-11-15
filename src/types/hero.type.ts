import { IconType } from "react-icons";

export interface HeroProps {
  setIsModalOpen: (value: boolean) => void;
  scrollToSection: (id: string) => void;
}

export interface FeatureItem {
  icon: IconType;
  text: string;
}