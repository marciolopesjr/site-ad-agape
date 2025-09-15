type IconName = 'HeartIcon' | 'UserGroupIcon' | 'GlobeAltIcon';

export interface Pillar {
  icon: IconName;
  title: string;
  description: string;
}

export interface AboutContent {
  title: string;
  subtitle: string;
  pillars: Pillar[];
}

export const aboutContent: AboutContent = {
  title: 'Um Lugar de AMAR e CUIDAR',
  subtitle: 'Nossa identidade é expressa em três pilares fundamentais.',
  pillars: [
    {
      icon: 'HeartIcon',
      title: 'Amor',
      description: 'O fundamento de tudo o que fazemos, refletindo o amor de Deus por todos.',
    },
    {
      icon: 'UserGroupIcon',
      title: 'Cuidado',
      description: 'Cuidamos uns dos outros em uma comunidade que acolhe e apoia.',
    },
    {
      icon: 'GlobeAltIcon',
      title: 'Missões',
      description: 'Levamos a mensagem de esperança para nossa cidade e até os confins da terra.',
    },
  ],
};