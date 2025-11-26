export interface Teacher {
  id: number;
  name: string;
  subject: string;
  category: SubjectCategory;
  channelUrl: string;
  avatarUrl: string;
}

export enum SubjectCategory {
  ALL = 'الكل',
  ARABIC = 'لغة عربية',
  MATH = 'رياضيات',
  ENGLISH = 'لغة إنجليزية',
  CHEMISTRY = 'كيمياء',
  PHYSICS = 'فيزياء',
  HISTORY = 'تاريخ',
}

export interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface RevisionFile {
  id: string;
  title: string;
  subject: string;
  year: number;
  examType: string;
  fileName?: string;
  fileSize?: string;
  videoUrl?: string;
  uploadDate: string;
  type: 'monthly' | 'final';
}