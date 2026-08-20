import { IconType } from 'react-icons';

export interface Service {
  title: string;
  description: string;
  icon?: string;
  icon2?: IconType;
  color?: string;
  benefits: string[];
}

export interface SocialLink {
  name: string;
  icon?: IconType;
  url: string;
  username?: string;
}
