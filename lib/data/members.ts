export type SocialLink = {
  label: string;
  platform: 'github' | 'linkedin' | 'instagram' | 'twitter' | 'website';
  url: string;
};

export type Member = {
  id: number;
  nickname: string;
  slogan: string;
  specializations: string[];
  joinedYear: string;
  avatarUrl: string;
  socials: SocialLink[];
};

export const MEMBERS: Member[] = [
  {
    id: 1,
    nickname: 'K4lameety',
    slogan: '-',
    specializations: ['Web', 'Forensics'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-k4lameety.png',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/rhkapota' }
    ]
  },
  {
    id: 2,
    nickname: 'Kaiser114',
    slogan: 'Money oriented',
    specializations: ['Crypto', 'Osint'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-kaiser114.png',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/kaiser-114' },
      { label: 'Instagram', platform: 'instagram', url: 'https://www.instagram.com/vyudha_' },
    ]
  },
  {
    id: 3,
    nickname: 'leosycthe',
    slogan: 'Waiting for ret2isekai payload',
    specializations: ['Reverse', 'Pwn'],
    joinedYear: '2024',
    avatarUrl: '/image/avatar-leosycthe.png',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/leosycthe' },
      { label: 'Website', platform: 'website', url: 'https://leosycthe.github.io' },
      { label: 'LinkedIn', platform: 'linkedin', url: 'https://www.linkedin.com/in/muhammad-rayhan-widayat' }
    ]
  },
  {
    id: 4,
    nickname: 'Baby Boy',
    slogan: 'You are magic',
    specializations: ['Web', 'Reverse'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-babyboy.png',
    socials: [
      { label: 'X / Twitter', platform: 'twitter', url: 'https://x.com/wiraishero' }
    ]
  },
  {
    id: 5,
    nickname: 'LrmIpsm',
    slogan: 'Hanya Mahasiswa Biasa',
    specializations: ['Misc', 'Web'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-lrmIpsm.png',
    socials: []
  },
  {
    id: 6,
    nickname: 'D4nielll',
    slogan: 'Securing the Digital Future',
    specializations: ['Web','Network'],
    joinedYear: '2025',
    avatarUrl: '/image/d4niel.jpg',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/danielll4k' },
    ]
  },
  {
    id: 7,
    nickname: 'youhav3me',
    slogan: '"Long story short, I Survived" -Taylor Swift',
    specializations: ['Misc'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-youhav3me.png',
    socials: []
  },
  {
    id: 8,
    nickname: '0x7A347068',
    slogan: 'this is freedom.',
    specializations: ['Pwn'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-z4phkiel.png',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/krm-z4phkiel' },
    ]
  },
  {
    id: 9,
    nickname: 'Neferpit0u',
    slogan: 'Join CySec first, being skilled is optional',
    specializations: ['Web', 'Crypto'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-neferpit0u.png',
    socials: []
  },
  {
    id: 10,
    nickname: 'Naomii',
    slogan: '',
    specializations: ['Network', 'Blockchain'],
    joinedYear: '2025',
    avatarUrl: '/image/avatar-naomii.png',
    socials: [
      { label: 'GitHub', platform: 'github', url: 'https://github.com/kakonoomoidee' },
    ]
  }
];
