import type { Lang } from './lang';

/** One-line explanations for the library's categories (style and level). */
export const STYLE_DESC: Record<Lang, Record<string, string>> = {
  en: {
    slow: 'Smooth, even breathing at about 5–6 breaths a minute. The gentlest way to calm the body.',
    paced: 'A set count for each phase (inhale, hold, exhale). Easy to follow and good for focus or winding down.',
    humming: 'Breathing out with a hum. The vibration is soothing and slows the breath naturally.',
    nostril: 'Breathing through one nostril at a time to balance and steady the mind.',
    cooling: 'Breathing in over a curled tongue to feel cooler and calmer.',
    vigorous: 'Fast, strong breathing that energises. Not for beginners, and not before sleep.',
    retention: 'Holding the breath after inhaling or exhaling. Advanced: learn it with care.',
    other: 'Methods that do not fit the other groups.',
  },
  pt: {
    slow: 'Respiração suave e regular, a cerca de 5–6 por minuto. A forma mais gentil de acalmar o corpo.',
    paced: 'Uma contagem definida para cada fase (inspirar, reter, expirar). Fácil de seguir; boa para foco ou desacelerar.',
    humming: 'Expirar com um zumbido. A vibração acalma e abranda a respiração naturalmente.',
    nostril: 'Respirar por uma narina de cada vez para equilibrar e firmar a mente.',
    cooling: 'Inspirar sobre a língua enrolada para sentir mais frescor e calma.',
    vigorous: 'Respiração rápida e forte que energiza. Não é para iniciantes nem antes de dormir.',
    retention: 'Reter o ar após inspirar ou expirar. Avançado: aprenda com cuidado.',
    other: 'Métodos que não se encaixam nos outros grupos.',
  },
  es: {
    slow: 'Respiración suave y uniforme, a unas 5–6 por minuto. La forma más suave de calmar el cuerpo.',
    paced: 'Una cuenta fija para cada fase (inhalar, retener, exhalar). Fácil de seguir; buena para enfocarte o relajarte.',
    humming: 'Exhalar con un zumbido. La vibración calma y frena la respiración de forma natural.',
    nostril: 'Respirar por una fosa nasal a la vez para equilibrar y estabilizar la mente.',
    cooling: 'Inhalar sobre la lengua enrollada para sentir más frescor y calma.',
    vigorous: 'Respiración rápida y fuerte que energiza. No es para principiantes ni antes de dormir.',
    retention: 'Retener el aire tras inhalar o exhalar. Avanzado: aprende con cuidado.',
    other: 'Métodos que no encajan en los otros grupos.',
  },
};

export const LEVEL_DESC: Record<Lang, Record<string, string>> = {
  en: {
    gentle: 'Safe and easy to start with. Good for everyone.',
    intermediate: 'A bit more demanding. Try after you are comfortable with gentle ones.',
    advanced: 'Intense or breath-hold practices. Not for everyone: read the cautions first.',
  },
  pt: {
    gentle: 'Seguras e fáceis para começar. Boas para todos.',
    intermediate: 'Um pouco mais exigentes. Experimente quando estiver à vontade com as suaves.',
    advanced: 'Práticas intensas ou com retenção. Não são para todos: leia os cuidados primeiro.',
  },
  es: {
    gentle: 'Seguras y fáciles para empezar. Buenas para todos.',
    intermediate: 'Algo más exigentes. Pruébalas cuando te sientas cómodo con las suaves.',
    advanced: 'Prácticas intensas o con retención. No son para todos: lee las precauciones primero.',
  },
};

export const LIB_TEXT: Record<Lang, { more: string; less: string; watch: string; goalHint: string }> = {
  en: { more: 'Full explanation & how to', less: 'Hide', watch: 'Watch', goalHint: '' },
  pt: { more: 'Explicação completa e como fazer', less: 'Ocultar', watch: 'Ver', goalHint: '' },
  es: { more: 'Explicación completa y cómo hacerlo', less: 'Ocultar', watch: 'Ver', goalHint: '' },
};
