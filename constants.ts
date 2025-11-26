import { SubjectCategory, Teacher } from './types';

// Using consistent high-quality placeholders. In a real app, these would be real YT profile pics.
export const TEACHERS_DATA: Teacher[] = [
  {
    id: 1,
    name: "مستر محمد صلاح",
    subject: "اللغة العربية",
    category: SubjectCategory.ARABIC,
    channelUrl: "https://www.youtube.com/@mohamedsalah.bassthalk",
    avatarUrl: "https://picsum.photos/id/1011/200/200"
  },
  {
    id: 2,
    name: "مستر لطفي زهران",
    subject: "الرياضيات",
    category: SubjectCategory.MATH,
    channelUrl: "https://www.youtube.com/@-mrlotfyzahran4469",
    avatarUrl: "https://picsum.photos/id/1025/200/200"
  },
  {
    id: 3,
    name: "مستر عبد الحميد",
    subject: "اللغة الإنجليزية",
    category: SubjectCategory.ENGLISH,
    channelUrl: "https://www.youtube.com/@fullmarkinenglish",
    avatarUrl: "https://picsum.photos/id/1005/200/200"
  },
  {
    id: 4,
    name: "مستر خالد صقر",
    subject: "الكيمياء",
    category: SubjectCategory.CHEMISTRY,
    channelUrl: "https://www.youtube.com/@khaledsakr8181",
    avatarUrl: "https://picsum.photos/id/1012/200/200"
  },
  {
    id: 5,
    name: "مستر عبد المعبود",
    subject: "الفيزياء",
    category: SubjectCategory.PHYSICS,
    channelUrl: "https://www.youtube.com/@mr.abdelmaaboud",
    avatarUrl: "https://picsum.photos/id/1027/200/200"
  },
  {
    id: 6,
    name: "مستر أحمد عادل",
    subject: "التاريخ",
    category: SubjectCategory.HISTORY,
    channelUrl: "https://www.youtube.com/@mrahmedadel9962",
    avatarUrl: "https://picsum.photos/id/1009/200/200"
  }
];

export const CATEGORIES = Object.values(SubjectCategory);
