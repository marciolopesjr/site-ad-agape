export interface SermonsContent {
  title: string;
  subtitle: string;
  watchOnYouTube: string;
  fetchError: string;
}

export const sermonsContent: SermonsContent = {
  title: 'Últimas Mensagens',
  subtitle: 'Perca nenhuma pregação! Assista em nosso canal e seja edificado durante a semana.',
  watchOnYouTube: 'Assistir no YouTube',
  fetchError: 'Não foi possível carregar as mensagens. Tente novamente mais tarde.',
};