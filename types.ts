
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  image?: string;
  isVoice?: boolean;
}

export interface Scheme {
  title: string;
  description: string;
  link: string;
  category: string;
}

export enum AppMode {
  Chat = 'chat',
  Voice = 'voice',
  Schemes = 'schemes',
  ImageAnalysis = 'image'
}
