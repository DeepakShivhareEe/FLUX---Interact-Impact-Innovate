import shivamRaiImage from '@/assets/images/president.webp';

export interface ArchiveMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  branch: string;
  batch: string;
  email?: string;
  linkedin?: string;
  image: string;
  imagePosition?: string;
}

export const archiveMembers: ArchiveMember[] = [
  {
    id: 'shivam-rai',
    name: 'Shivam Rai',
    role: 'President 2025-26',
    tenure: '2025–26',
    branch: 'CSE',
    batch: "'26",
    email: 'president@flux.edu',
    linkedin: 'https://www.linkedin.com/in/shivam-rai-a64b84298/',
    image: shivamRaiImage,
    imagePosition: 'center 15%',
  },
];
