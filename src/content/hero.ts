export interface HeroContent {
  tagline: string;
  title: string;
  subtitle: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary: {
    text: string;
    href: string;
  };
}

export const heroContent: HeroContent = {
  tagline: 'Amor, Cuidado & Missões',
  title: 'AD Ágape',
  subtitle: 'Uma igreja-família para você se conectar com Deus e com pessoas.',
  ctaPrimary: {
    text: 'Sou Novo Aqui',
    href: '#contato',
  },
  ctaSecondary: {
    text: 'Assista Online',
    href: '#mensagens',
  },
};