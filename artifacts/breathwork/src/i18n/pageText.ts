import type { Lang } from './lang';

export interface PageText {
  coachLink: string; settingsLink: string; back: string;
  coachTitle: string; settingsTitle: string;
  remTitle: string; remSub: string; remTime: string; remGoogle: string; remIcs: string; remNote: string;
  remEventTitle: string; remEventDetails: string;
  backupTitle: string;
}

export const PAGE_TEXT: Record<Lang, PageText> = {
  en: {
    coachLink: 'Your coach', settingsLink: 'Reminders & backup', back: '← Back',
    coachTitle: 'Your coach', settingsTitle: 'Reminders & backup',
    remTitle: 'Daily reminder', remSub: 'Pick a time and add a repeating daily "Breathe" event to your calendar. Your calendar then reminds you on every device.',
    remTime: 'Time', remGoogle: 'Add to Google Calendar', remIcs: 'Download for Apple / Outlook / other calendars',
    remNote: 'Your calendar app handles the alert. Nothing is sent to us.',
    remEventTitle: 'Breathwork: time to breathe', remEventDetails: 'Take 5 minutes to breathe. Open the app: https://joaof0000.github.io/the-breathing-app/',
    backupTitle: 'Backup',
  },
  pt: {
    coachLink: 'O seu coach', settingsLink: 'Lembretes e cópia de segurança', back: '← Voltar',
    coachTitle: 'O seu coach', settingsTitle: 'Lembretes e cópia de segurança',
    remTitle: 'Lembrete diário', remSub: 'Escolha a hora e adicione ao seu calendário um evento diário "Respirar". O calendário avisa-o em todos os dispositivos.',
    remTime: 'Hora', remGoogle: 'Adicionar ao Google Calendar', remIcs: 'Transferir para Apple / Outlook / outros calendários',
    remNote: 'O alerta é feito pela sua app de calendário. Nada é enviado para nós.',
    remEventTitle: 'Breathwork: hora de respirar', remEventDetails: 'Reserve 5 minutos para respirar. Abra a app: https://joaof0000.github.io/the-breathing-app/',
    backupTitle: 'Cópia de segurança',
  },
  es: {
    coachLink: 'Tu coach', settingsLink: 'Recordatorios y copia de seguridad', back: '← Volver',
    coachTitle: 'Tu coach', settingsTitle: 'Recordatorios y copia de seguridad',
    remTitle: 'Recordatorio diario', remSub: 'Elige una hora y añade a tu calendario un evento diario "Respirar". Tu calendario te avisa en todos tus dispositivos.',
    remTime: 'Hora', remGoogle: 'Añadir a Google Calendar', remIcs: 'Descargar para Apple / Outlook / otros calendarios',
    remNote: 'El aviso lo hace tu app de calendario. No se envía nada a nosotros.',
    remEventTitle: 'Breathwork: hora de respirar', remEventDetails: 'Dedica 5 minutos a respirar. Abre la app: https://joaof0000.github.io/the-breathing-app/',
    backupTitle: 'Copia de seguridad',
  },
};
