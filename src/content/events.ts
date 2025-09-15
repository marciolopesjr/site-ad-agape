type IconName = 'SparklesIcon' | 'UserGroupIcon' | 'FireIcon';

export interface EventCard {
  icon: IconName;
  title: string;
  schedule: string;
  description: string;
  isFeatured?: boolean;
}

export interface EventsContent {
  title: string;
  events: EventCard[];
}

export const eventsContent: EventsContent = {
  title: 'Nossa Programação Semanal',
  events: [
    {
      icon: 'FireIcon',
      title: 'Culto de Jovens',
      schedule: 'Sábados às 20h',
      description: 'Um tempo de louvor, palavra e comunhão para a juventude.',
    },
    {
      icon: 'UserGroupIcon',
      title: 'Celebração da Família',
      schedule: 'Domingos às 20h',
      description: 'O encontro de toda a igreja para celebrar ao Senhor.',
      isFeatured: true,
    },
    {
      icon: 'SparklesIcon',
      title: 'Culto de Oração',
      schedule: 'Quartas às 20h',
      description: 'Um momento para buscarmos juntos a face de Deus.',
    },
  ],
};