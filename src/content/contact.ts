type IconName = 'MapPinIcon' | 'ClockIcon' | 'UserGroupIcon';

export interface InfoBlock {
  icon: IconName;
  title: string;
  details: string;
}

export interface ContactInfo {
  header: string;
  title: string;
  subtitle: string;
  infoBlocks: InfoBlock[];
  socialsHeader: string;
  mapUrl: string;
}

export const contactContent: ContactInfo = {
  header: 'Informações',
  title: 'Venha Adorar Conosco',
  subtitle: 'Estamos de braços abertos para receber você e sua família. Encontre-nos e conecte-se conosco.',
  infoBlocks: [
    {
      icon: 'MapPinIcon',
      title: 'Endereço',
      details: 'Av. G, n° 81, Atlântida, Xangri-lá - RS',
    },
    {
      icon: 'ClockIcon',
      title: 'Culto de Celebração',
      details: 'Todos os Domingos às 20:00h',
    },
    {
      icon: 'UserGroupIcon',
      title: 'Liderança',
      details: 'Pastores José e Karina',
    },
  ],
  socialsHeader: 'Siga-nos',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450.297424269151!2d-50.02120532381283!3d-30.142998734568853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9518117764e57841%3A0x6b876495f32a74e5!2sAD%20%C3%81gape%20Xangri-l%C3%A1!5e0!3m2!1spt-BR!2sbr!4v1694086616646!5m2!1spt-BR!2sbr',
};