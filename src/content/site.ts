export interface SocialLink {
  name: 'Instagram' | 'YouTube';
  url: string;
}

export interface SiteInfo {
  churchName: string;
  tagline: string;
  socials: SocialLink[];
}

export const siteContent: SiteInfo = {
  churchName: 'AD Ágape Xangri-lá',
  tagline: 'Um lugar de AMAR e CUIDAR.',
  socials: [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/adagapeoficial/',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@adagapeoficial',
    },
  ],
};