export interface NavLink {
  text: string;
  href: string;
}

export interface Navigation {
  links: NavLink[];
  cta: NavLink;
}

export const navigationContent: Navigation = {
  links: [
    { text: 'Sobre', href: '#sobre' },
    { text: 'Eventos', href: '#eventos' },
    { text: 'Mensagens', href: '#mensagens' },
  ],
  cta: { text: 'Visite-nos', href: '#contato' },
};