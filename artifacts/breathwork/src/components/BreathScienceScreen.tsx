import type { Lang } from '../i18n/lang';
import { useX } from '../i18n/extra';
import { useLang } from '../i18n/LangContext';
import GoalIcon from './GoalIcon';
import './BreathScienceScreen.css';

interface Reason {
  icon: string;
  title: string;
  body: string;
  stat?: string;
}

interface DiaphStep {
  num: string;
  text: string;
}

interface VideoCard {
  title: string;
  sub: string;
}

interface Content {
  back: string;
  badge: string;
  headline: string;
  sub: string;
  whyTitle: string;
  reasons: Reason[];
  diaphTitle: string;
  diaphIntro: string;
  diaphCaption: string;
  anatExhale: string;
  anatDiaphRises: string;
  anatInhale: string;
  anatDiaphDescends: string;
  diaphMotionKicker: string;
  diaphMotionCycle: string;
  diaphInhaleAction: string;
  diaphExhaleAction: string;
  diaphWhatTitle: string;
  diaphWhat: string;
  diaphStepsTitle: string;
  diaphSteps: DiaphStep[];
  diaphCheckTitle: string;
  diaphChecks: string[];
  diaphMistakeTitle: string;
  diaphMistake: string;
  diaphPracticeTitle: string;
  diaphPractice: string;
  scienceNote: string;
  videosTitle: string;
  videos: VideoCard[];
  cta: string;
}

const SOURCES: ({ name: string; url: string } | null)[] = [
  { name: 'Zaccaro et al., 2018', url: 'https://pubmed.ncbi.nlm.nih.gov/30245619/' },
  { name: 'Lundberg et al., 1996', url: 'https://pubmed.ncbi.nlm.nih.gov/8971255/' },
  { name: 'Ma et al., 2017', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5455070/' },
  { name: 'Meta-analysis, 2019', url: 'https://pubmed.ncbi.nlm.nih.gov/31331557/' },
  { name: 'Tsuji et al., 1994', url: 'https://pubmed.ncbi.nlm.nih.gov/8044959/' },
  { name: 'Zaccaro et al., 2018', url: 'https://pubmed.ncbi.nlm.nih.gov/30245619/' },
  { name: 'Kox et al., 2014', url: 'https://pubmed.ncbi.nlm.nih.gov/24799686/' },
  null,
  { name: 'Balban et al., 2023', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/' },
  { name: 'StatPearls', url: 'https://www.ncbi.nlm.nih.gov/books/NBK482414/' },
];
const REASON_ICONS = ['trauma', 'focus', 'calm', 'health', 'performance', 'sleep', 'recovery', 'energy', 'spiritual', 'transmute'];
const SRC_WORD: Record<Lang, string> = { en: 'Source', pt: 'Fonte', es: 'Fuente' };

const CONTENT: Record<Lang, Content> = {
  en: {
    back: '← Back',
    badge: 'The Science',
    headline: 'Why Your Breath Changes Everything',
    sub: 'Most people breathe 20,000 times a day — on autopilot. Here is what happens when you take conscious control.',
    whyTitle: '10 Reasons to Breathe Consciously',
    reasons: [
      {
        icon: '⚡',
        title: 'You Can Influence Your Nervous System',
        body: 'Breathing is the one automatic function you can also control on purpose. A systematic review of slow breathing (under 10 breaths a minute) links it to higher heart rate variability, more parasympathetic (\'rest-and-digest\') activity, and less anxiety, depression and anger.',
        stat: 'Slow breathing → calmer body (15-study review)',
      },
      {
        icon: '🧠',
        title: 'Nasal Breathing & Oxygen',
        body: 'Air through the nose picks up nitric oxide made in the nasal passages. In a small 1996 study, healthy volunteers had about 10% higher blood oxygen tension when breathing through the nose than through the mouth.',
        stat: 'About 10% higher blood oxygen vs mouth breathing',
      },
      {
        icon: '💆',
        title: 'Stress & Anxiety Relief',
        body: 'In an 8-week trial (20 sessions), diaphragmatic breathing lowered the stress hormone cortisol and improved attention and mood compared with a control group.',
        stat: 'Lower cortisol after 8 weeks of practice',
      },
      {
        icon: '❤️',
        title: 'Lower Blood Pressure',
        body: 'A meta-analysis of 17 trials found slow breathing lowered systolic blood pressure by about 5.6 mmHg and diastolic by about 3 mmHg on average. The effect is modest and varies between studies.',
        stat: 'About 5–6 mmHg average drop (17 trials)',
      },
      {
        icon: '📈',
        title: 'Heart Rate Variability',
        body: 'HRV is the variation in time between heartbeats. In the Framingham study of 736 older adults, lower HRV was linked to a higher risk of death. Slow breathing raises HRV in the moment; whether that adds years has not been proven.',
        stat: 'Low HRV is linked to higher mortality risk',
      },
      {
        icon: '😴',
        title: 'Wind Down for Sleep',
        body: 'Slow breathing lowers arousal and promotes relaxation, which is why it is a popular bedtime routine. Direct evidence on sleep quality is still limited, so treat it as a helpful habit, not a cure.',
        stat: 'Lowers arousal: a good wind-down',
      },
      {
        icon: '🛡️',
        title: 'Immune Function',
        body: 'In a 2014 Radboud University study, 12 men trained for 10 days in breathing, cold exposure and meditation. After an endotoxin injection they had a weaker inflammatory response than 12 untrained men. It was a small study and a combined training, so breathing alone is not proven.',
        stat: 'Peer-reviewed, small study (PNAS, 2014)',
      },
      {
        icon: '🔥',
        title: 'Energy & Alertness',
        body: 'Power-breathing techniques (Bhastrika, Kapalabhati, Wim Hof) are stimulating rather than calming, and many people feel alert afterwards. Research on lasting energy is limited. Skip them before bed, and if you have heart conditions or are pregnant.',
        stat: 'Felt effect; limited research',
      },
      {
        icon: '😌',
        title: 'Mood & Emotional Regulation',
        body: 'In a 2023 Stanford-led randomized study, 5 minutes a day of cyclic sighing (a long, slow exhale) improved mood more than mindfulness meditation over one month.',
        stat: 'Better mood in 5 min a day (2023 study)',
      },
      {
        icon: '🌬️',
        title: 'Understanding CO₂',
        body: 'In healthy people the urge to breathe is driven mainly by rising CO₂ (and the acidity it causes) sensed in the brainstem, not by falling oxygen. That is why a breath hold feels urgent long before oxygen runs low.',
        stat: 'CO₂, not O₂, drives the urge to breathe',
      },
    ],
    diaphTitle: 'How to Breathe from Your Diaphragm',
    diaphIntro: 'Diaphragmatic breathing is the foundation of every technique in this app. It is how you were designed to breathe — and how almost nobody breathes by adulthood.',
    diaphCaption: 'The diaphragm is a muscle. It contracts downward to draw air in, and relaxes upward to push air out.',
    anatExhale: 'EXHALE',
    anatDiaphRises: 'diaphragm rises',
    anatInhale: 'INHALE',
    anatDiaphDescends: 'diaphragm descends',
    diaphMotionKicker: 'A quiet lesson in motion',
    diaphMotionCycle: 'Breathing cycle',
    diaphInhaleAction: 'makes room',
    diaphExhaleAction: 'returns',
    diaphWhatTitle: 'What is the diaphragm?',
    diaphWhat: 'The diaphragm is a large, dome-shaped muscle that sits at the base of your lungs, separating the chest from the abdomen. When it contracts and flattens downward, it creates a vacuum that draws air deep into the lower lobes of the lungs — the most oxygen-rich regions. Chest breathing uses roughly ⅓ of lung capacity. Diaphragmatic breathing uses the full lung — plus stimulates the vagus nerve fibres that run through the diaphragm itself.',
    diaphStepsTitle: 'Step-by-step: learn it in 5 minutes',
    diaphSteps: [
      { num: '1', text: 'Lie flat on your back. Place your right hand on your belly (just above the navel) and your left hand on your chest.' },
      { num: '2', text: 'Close your mouth. Breathe in slowly through your nose for 4 counts. Your right hand (belly) should rise. Your left hand (chest) should barely move.' },
      { num: '3', text: 'Pause briefly at the top — just a natural, relaxed pause, no straining.' },
      { num: '4', text: 'Exhale slowly through your nose or pursed lips for 6–8 counts. Feel the belly fall completely back toward the spine.' },
      { num: '5', text: 'Repeat for 10 breaths. With each cycle, try to send the breath deeper — feel the ribcage expand sideways as well as the belly forward.' },
    ],
    diaphCheckTitle: 'How to know it is working',
    diaphChecks: [
      'Your belly rises and falls more than your chest',
      'Your shoulders stay relaxed and low',
      'You feel a calming effect within 2–3 minutes',
      'Your exhale is longer and more complete than your inhale',
    ],
    diaphMistakeTitle: 'The most common mistake',
    diaphMistake: 'Pulling the stomach in on the inhale. This is the opposite of what you want. On the inhale the belly softens and expands outward as the diaphragm descends. On the exhale, the belly draws back in as the diaphragm rises.',
    diaphPracticeTitle: 'Building the habit',
    diaphPractice: 'Practise 5 minutes lying down every day for one week. Within 7 days your resting breathing pattern will begin to shift automatically — even during stress. This is the single highest-leverage habit in the entire app.',
    scienceNote: 'Each card links to its source study. Findings come from small or mixed studies and are not medical advice.',
    videosTitle: 'Watch & Learn',
    videos: [
      { title: 'Breathing & the nervous system', sub: 'How breath directly controls stress & calm' },
      { title: 'Why nasal breathing matters', sub: 'Nitric oxide, oxygen uptake & brain function' },
      { title: 'Heart rate variability explained', sub: 'Why HRV predicts health & how breathing improves it' },
      { title: 'Breathing & the immune system', sub: 'Wim Hof study: conscious breath controls immunity' },
    ],
    cta: 'Start breathing →',
  },

  pt: {
    back: '← Voltar',
    badge: 'A Ciência',
    headline: 'Por Que Sua Respiração Muda Tudo',
    sub: 'A maioria das pessoas respira 20.000 vezes por dia — no piloto automático. Veja o que acontece quando você assume o controle consciente.',
    whyTitle: '10 Razões Para Respirar Conscientemente',
    reasons: [
      {
        icon: '⚡',
        title: 'Você Pode Influenciar Seu Sistema Nervoso',
        body: 'A respiração é a única função automática que você também pode controlar de propósito. Uma revisão sistemática da respiração lenta (menos de 10 por minuto) a associa a maior variabilidade da frequência cardíaca, mais atividade parassimpática e menos ansiedade, depressão e raiva.',
        stat: 'Respiração lenta → corpo mais calmo (revisão de 15 estudos)',
      },
      {
        icon: '🧠',
        title: 'Respiração Nasal e Oxigênio',
        body: 'O ar que passa pelo nariz recebe óxido nítrico produzido nas vias nasais. Em um pequeno estudo de 1996, voluntários saudáveis tiveram cerca de 10% mais tensão de oxigênio no sangue respirando pelo nariz do que pela boca.',
        stat: 'Cerca de 10% mais oxigênio no sangue vs. boca',
      },
      {
        icon: '💆',
        title: 'Alívio do Estresse e Ansiedade',
        body: 'Em um ensaio de 8 semanas (20 sessões), a respiração diafragmática reduziu o cortisol, o hormônio do estresse, e melhorou a atenção e o humor em comparação com o grupo controle.',
        stat: 'Menos cortisol após 8 semanas de prática',
      },
      {
        icon: '❤️',
        title: 'Pressão Arterial Mais Baixa',
        body: 'Uma meta-análise de 17 ensaios mostrou que a respiração lenta reduziu a pressão sistólica em cerca de 5,6 mmHg e a diastólica em cerca de 3 mmHg, em média. O efeito é modesto e varia entre estudos.',
        stat: 'Queda média de 5–6 mmHg (17 ensaios)',
      },
      {
        icon: '📈',
        title: 'Variabilidade da Frequência Cardíaca',
        body: 'A VFC é a variação no tempo entre os batimentos. No estudo de Framingham com 736 idosos, VFC mais baixa esteve ligada a maior risco de morte. A respiração lenta aumenta a VFC no momento; que isso acrescente anos de vida não foi provado.',
        stat: 'VFC baixa está ligada a maior risco de morte',
      },
      {
        icon: '😴',
        title: 'Relaxar para Dormir',
        body: 'A respiração lenta reduz a ativação e promove relaxamento, por isso é uma rotina popular antes de dormir. A evidência direta sobre qualidade do sono ainda é limitada: trate como um bom hábito, não como cura.',
        stat: 'Reduz a ativação: bom para desacelerar',
      },
      {
        icon: '🛡️',
        title: 'Função Imune',
        body: 'Em um estudo de 2014 da Universidade Radboud, 12 homens treinaram por 10 dias respiração, exposição ao frio e meditação. Após uma injeção de endotoxina, tiveram resposta inflamatória mais fraca que 12 homens sem treino. Foi um estudo pequeno e com treino combinado, então a respiração isolada não está provada.',
        stat: 'Revisado por pares, estudo pequeno (PNAS, 2014)',
      },
      {
        icon: '🔥',
        title: 'Energia e Alerta',
        body: 'As técnicas de respiração energética (Bhastrika, Kapalabhati, Wim Hof) estimulam em vez de acalmar, e muitas pessoas se sentem alertas depois. A pesquisa sobre energia duradoura é limitada. Evite antes de dormir, e se tiver problemas cardíacos ou estiver grávida.',
        stat: 'Efeito sentido; pesquisa limitada',
      },
      {
        icon: '😌',
        title: 'Humor e Regulação Emocional',
        body: 'Em um estudo randomizado de 2023 liderado por Stanford, 5 minutos por dia de suspiro cíclico (expiração longa e lenta) melhoraram o humor mais do que a meditação mindfulness ao longo de um mês.',
        stat: 'Melhor humor com 5 min por dia (estudo de 2023)',
      },
      {
        icon: '🌬️',
        title: 'Entendendo o CO₂',
        body: 'Em pessoas saudáveis, a vontade de respirar é causada principalmente pelo aumento do CO₂ (e da acidez que ele causa) detectado no tronco cerebral, não pela queda do oxigênio. Por isso uma retenção parece urgente muito antes de o oxigênio ficar baixo.',
        stat: 'O CO₂, não o O₂, causa a vontade de respirar',
      },
    ],
    diaphTitle: 'Como Respirar Pelo Diafragma',
    diaphIntro: 'A respiração diafragmática é a base de todas as técnicas neste aplicativo. É como você foi projetado para respirar — e como quase ninguém respira na idade adulta.',
    diaphCaption: 'O diafragma é um músculo. Ele se contrai para baixo para atrair ar e relaxa para cima para expeli-lo.',
    anatExhale: 'EXPIRAR',
    anatDiaphRises: 'diafragma sobe',
    anatInhale: 'INSPIRAR',
    anatDiaphDescends: 'diafragma desce',
    diaphMotionKicker: 'Uma lição tranquila em movimento',
    diaphMotionCycle: 'Ciclo respiratório',
    diaphInhaleAction: 'cria espaço',
    diaphExhaleAction: 'retorna',
    diaphWhatTitle: 'O que é o diafragma?',
    diaphWhat: 'O diafragma é um músculo grande em forma de cúpula que fica na base dos pulmões, separando o tórax do abdômen. Quando se contrai e achata para baixo, cria um vácuo que atrai ar profundamente para os lobos inferiores dos pulmões — as regiões mais ricas em oxigênio. A respiração torácica usa cerca de ⅓ da capacidade pulmonar. A respiração diafragmática usa o pulmão inteiro — além de estimular as fibras do nervo vago que percorrem o próprio diafragma.',
    diaphStepsTitle: 'Passo a passo: aprenda em 5 minutos',
    diaphSteps: [
      { num: '1', text: 'Deite de costas. Coloque a mão direita na barriga (logo acima do umbigo) e a mão esquerda no peito.' },
      { num: '2', text: 'Feche a boca. Inspire lentamente pelo nariz por 4 tempos. Sua mão direita (barriga) deve subir. Sua mão esquerda (peito) deve mal se mover.' },
      { num: '3', text: 'Pause brevemente no topo — apenas uma pausa natural e relaxada, sem forçar.' },
      { num: '4', text: 'Expire lentamente pelo nariz ou pelos lábios franzidos por 6–8 tempos. Sinta a barriga descer completamente em direção à coluna.' },
      { num: '5', text: 'Repita por 10 respirações. A cada ciclo, tente enviar a respiração mais fundo — sinta a caixa torácica expandir lateralmente, assim como a barriga avança.' },
    ],
    diaphCheckTitle: 'Como saber se está funcionando',
    diaphChecks: [
      'Sua barriga sobe e desce mais do que seu peito',
      'Seus ombros ficam relaxados e baixos',
      'Você sente um efeito calmante em 2–3 minutos',
      'Sua expiração é mais longa e completa do que sua inspiração',
    ],
    diaphMistakeTitle: 'O erro mais comum',
    diaphMistake: 'Puxar o estômago para dentro ao inspirar. Isso é o oposto do que você quer. Na inspiração, a barriga amolece e se expande para fora enquanto o diafragma desce. Na expiração, a barriga se retrai enquanto o diafragma sobe.',
    diaphPracticeTitle: 'Construindo o hábito',
    diaphPractice: 'Pratique 5 minutos deitado todos os dias durante uma semana. Em 7 dias, seu padrão de respiração em repouso começará a mudar automaticamente — mesmo durante o estresse. Este é o hábito de maior alavancagem em todo o aplicativo.',
    scienceNote: 'Cada cartão leva ao estudo de origem. Os resultados vêm de estudos pequenos ou mistos e não são aconselhamento médico.',
    videosTitle: 'Assista e Aprenda',
    videos: [
      { title: 'Respiração e sistema nervoso', sub: 'Como a respiração controla o estresse e a calma' },
      { title: 'Por que a respiração nasal importa', sub: 'Óxido nítrico, absorção de oxigênio e função cerebral' },
      { title: 'Variabilidade da frequência cardíaca explicada', sub: 'Por que a VFC prevê saúde e como a respiração a melhora' },
      { title: 'Respiração e sistema imune', sub: 'Estudo Wim Hof: a respiração consciente controla a imunidade' },
    ],
    cta: 'Começar a respirar →',
  },

  es: {
    back: '← Volver',
    badge: 'La Ciencia',
    headline: 'Por Qué Tu Respiración lo Cambia Todo',
    sub: 'La mayoría de las personas respira 20.000 veces al día — en piloto automático. Esto es lo que ocurre cuando tomas el control consciente.',
    whyTitle: '10 Razones Para Respirar Conscientemente',
    reasons: [
      {
        icon: '⚡',
        title: 'Puedes Influir en Tu Sistema Nervioso',
        body: 'La respiración es la única función automática que también puedes controlar a propósito. Una revisión sistemática de la respiración lenta (menos de 10 por minuto) la vincula con mayor variabilidad de la frecuencia cardíaca, más actividad parasimpática y menos ansiedad, depresión e ira.',
        stat: 'Respiración lenta → cuerpo más calmado (revisión de 15 estudios)',
      },
      {
        icon: '🧠',
        title: 'Respiración Nasal y Oxígeno',
        body: 'El aire que pasa por la nariz recoge óxido nítrico producido en las fosas nasales. En un pequeño estudio de 1996, voluntarios sanos tuvieron cerca de un 10% más de tensión de oxígeno en sangre al respirar por la nariz que por la boca.',
        stat: 'Cerca de 10% más oxígeno en sangre vs. boca',
      },
      {
        icon: '💆',
        title: 'Alivio del Estrés y la Ansiedad',
        body: 'En un ensayo de 8 semanas (20 sesiones), la respiración diafragmática redujo el cortisol, la hormona del estrés, y mejoró la atención y el ánimo frente a un grupo control.',
        stat: 'Menos cortisol tras 8 semanas de práctica',
      },
      {
        icon: '❤️',
        title: 'Presión Arterial Más Baja',
        body: 'Un metaanálisis de 17 ensayos halló que la respiración lenta redujo la presión sistólica unos 5,6 mmHg y la diastólica unos 3 mmHg de media. El efecto es modesto y varía entre estudios.',
        stat: 'Descenso medio de 5–6 mmHg (17 ensayos)',
      },
      {
        icon: '📈',
        title: 'Variabilidad de la Frecuencia Cardíaca',
        body: 'La VFC es la variación en el tiempo entre latidos. En el estudio de Framingham con 736 adultos mayores, una VFC más baja se asoció con mayor riesgo de muerte. La respiración lenta aumenta la VFC en el momento; que eso añada años no está demostrado.',
        stat: 'VFC baja se asocia con mayor riesgo de muerte',
      },
      {
        icon: '😴',
        title: 'Relajarte para Dormir',
        body: 'La respiración lenta reduce la activación y favorece la relajación, por eso es una rutina popular antes de dormir. La evidencia directa sobre la calidad del sueño aún es limitada: trátala como un buen hábito, no como una cura.',
        stat: 'Reduce la activación: buena para desacelerar',
      },
      {
        icon: '🛡️',
        title: 'Función Inmune',
        body: 'En un estudio de 2014 de la Universidad Radboud, 12 hombres entrenaron 10 días respiración, exposición al frío y meditación. Tras una inyección de endotoxina tuvieron una respuesta inflamatoria más débil que 12 hombres sin entrenar. Fue un estudio pequeño y con entrenamiento combinado, así que la respiración sola no está demostrada.',
        stat: 'Revisado por pares, estudio pequeño (PNAS, 2014)',
      },
      {
        icon: '🔥',
        title: 'Energía y Alerta',
        body: 'Las técnicas de respiración energética (Bhastrika, Kapalabhati, Wim Hof) estimulan en lugar de calmar, y muchas personas se sienten alerta después. La investigación sobre energía duradera es limitada. Evítalas antes de dormir, y si tienes problemas cardíacos o estás embarazada.',
        stat: 'Efecto percibido; investigación limitada',
      },
      {
        icon: '😌',
        title: 'Ánimo y Regulación Emocional',
        body: 'En un estudio aleatorizado de 2023 liderado por Stanford, 5 minutos al día de suspiro cíclico (exhalación larga y lenta) mejoraron el ánimo más que la meditación mindfulness durante un mes.',
        stat: 'Mejor ánimo con 5 min al día (estudio de 2023)',
      },
      {
        icon: '🌬️',
        title: 'Entendiendo el CO₂',
        body: 'En personas sanas, las ganas de respirar las provoca sobre todo el aumento de CO₂ (y la acidez que causa) detectado en el tronco encefálico, no la caída de oxígeno. Por eso una retención se siente urgente mucho antes de que el oxígeno baje.',
        stat: 'El CO₂, no el O₂, provoca las ganas de respirar',
      },
    ],
    diaphTitle: 'Cómo Respirar Desde el Diafragma',
    diaphIntro: 'La respiración diafragmática es la base de todas las técnicas en esta aplicación. Es como estás diseñado para respirar — y como casi nadie respira en la edad adulta.',
    diaphCaption: 'El diafragma es un músculo. Se contrae hacia abajo para atraer aire y se relaja hacia arriba para expulsarlo.',
    anatExhale: 'EXHALAR',
    anatDiaphRises: 'diafragma sube',
    anatInhale: 'INHALAR',
    anatDiaphDescends: 'diafragma desciende',
    diaphMotionKicker: 'Una lección tranquila en movimiento',
    diaphMotionCycle: 'Ciclo respiratorio',
    diaphInhaleAction: 'crea espacio',
    diaphExhaleAction: 'regresa',
    diaphWhatTitle: '¿Qué es el diafragma?',
    diaphWhat: 'El diafragma es un músculo grande en forma de cúpula que se asienta en la base de los pulmones, separando el tórax del abdomen. Cuando se contrae y se aplana hacia abajo, crea un vacío que atrae aire profundamente hacia los lóbulos inferiores de los pulmones — las regiones más ricas en oxígeno. La respiración torácica usa aproximadamente ⅓ de la capacidad pulmonar. La respiración diafragmática usa el pulmón completo — además de estimular las fibras del nervio vago que recorren el propio diafragma.',
    diaphStepsTitle: 'Paso a paso: apréndelo en 5 minutos',
    diaphSteps: [
      { num: '1', text: 'Acuéstate boca arriba. Coloca tu mano derecha en el vientre (justo encima del ombligo) y tu mano izquierda en el pecho.' },
      { num: '2', text: 'Cierra la boca. Inhala lentamente por la nariz durante 4 tiempos. Tu mano derecha (vientre) debe subir. Tu mano izquierda (pecho) apenas debe moverse.' },
      { num: '3', text: 'Haz una breve pausa en la cima — solo una pausa natural y relajada, sin forzar.' },
      { num: '4', text: 'Exhala lentamente por la nariz o labios fruncidos durante 6–8 tiempos. Siente cómo el vientre cae completamente hacia la columna.' },
      { num: '5', text: 'Repite durante 10 respiraciones. Con cada ciclo, intenta enviar la respiración más profundo — siente la caja torácica expandirse lateralmente además de que el vientre avanza.' },
    ],
    diaphCheckTitle: 'Cómo saber si está funcionando',
    diaphChecks: [
      'Tu vientre sube y baja más que tu pecho',
      'Tus hombros permanecen relajados y bajos',
      'Sientes un efecto calmante en 2–3 minutos',
      'Tu exhalación es más larga y completa que tu inhalación',
    ],
    diaphMistakeTitle: 'El error más común',
    diaphMistake: 'Meter el estómago hacia adentro al inhalar. Esto es lo contrario de lo que quieres. En la inhalación, el vientre se ablanda y se expande hacia afuera mientras el diafragma desciende. En la exhalación, el vientre se retrae mientras el diafragma asciende.',
    diaphPracticeTitle: 'Construyendo el hábito',
    diaphPractice: 'Practica 5 minutos acostado todos los días durante una semana. En 7 días tu patrón de respiración en reposo comenzará a cambiar automáticamente — incluso durante el estrés. Este es el hábito de mayor apalancamiento en toda la aplicación.',
    scienceNote: 'Cada tarjeta enlaza al estudio de origen. Los resultados vienen de estudios pequeños o mixtos y no son consejo médico.',
    videosTitle: 'Mira y Aprende',
    videos: [
      { title: 'Respiración y sistema nervioso', sub: 'Cómo la respiración controla el estrés y la calma' },
      { title: 'Por qué importa respirar por la nariz', sub: 'Óxido nítrico, absorción de oxígeno y función cerebral' },
      { title: 'La variabilidad de la frecuencia cardíaca explicada', sub: 'Por qué la VFC predice la salud y cómo la respiración la mejora' },
      { title: 'Respiración y sistema inmune', sub: 'Estudio Wim Hof: la respiración consciente controla la inmunidad' },
    ],
    cta: 'Empezar a respirar →',
  },
};

interface Props {
  onBack: () => void;
  onContinue?: () => void;
  onSkip?: () => void;
}

export default function BreathScienceScreen({ onBack, onContinue, onSkip }: Props) {
  const { lang } = useLang();
  const skip = useX().common.skip;
  const c = CONTENT[lang];

  return (
    <div className="bsci-page">
      {onSkip && <button className="skip-intro" onClick={onSkip}>{skip} →</button>}
      <div className="bsci-wrap">

        <button className="bsci-back" onClick={onBack}>{c.back}</button>

        <div className="bsci-hero">
          <span className="bsci-badge">{c.badge}</span>
          <h1 className="bsci-headline">{c.headline}</h1>
          <p className="bsci-sub">{c.sub}</p>
        </div>

        <section className="bsci-section">
          <h2 className="bsci-section-title">{c.whyTitle}</h2>
          <div className="bsci-reasons">
            {c.reasons.map((r, i) => (
              <div className="bsci-reason" key={i}>
                <div className="bsci-reason-header">
                  <span className="bsci-reason-icon"><GoalIcon name={REASON_ICONS[i]} size={36} fallback={r.icon} /></span>
                  <div>
                    <div className="bsci-reason-num">0{i + 1}</div>
                    <div className="bsci-reason-title">{r.title}</div>
                  </div>
                </div>
                <p className="bsci-reason-body">{r.body}</p>
                {r.stat && (
                  <div className="bsci-stat">{r.stat}</div>
                )}
                {SOURCES[i] && (
                  <a className="bsci-src" href={SOURCES[i]!.url} target="_blank" rel="noopener noreferrer">
                    {SRC_WORD[lang]}: {SOURCES[i]!.name} ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bsci-section bsci-diaphr">
          <h2 className="bsci-section-title">{c.diaphTitle}</h2>
          <p className="bsci-diaphr-intro">{c.diaphIntro}</p>

          <div className="bsci-card">
            <h3 className="bsci-card-title">{c.diaphWhatTitle}</h3>
            <p className="bsci-card-body">{c.diaphWhat}</p>
          </div>

          <div className="bsci-card">
            <h3 className="bsci-card-title">{c.diaphStepsTitle}</h3>
            <ol className="bsci-steps">
              {c.diaphSteps.map((s, i) => (
                <li key={i} className="bsci-step">
                  <span className="bsci-step-num">{s.num}</span>
                  <span className="bsci-step-text">{s.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bsci-card bsci-card--green">
            <h3 className="bsci-card-title">{c.diaphCheckTitle}</h3>
            <ul className="bsci-checks">
              {c.diaphChecks.map((ch, i) => (
                <li key={i} className="bsci-check">
                  <span className="bsci-check-mark">✓</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bsci-card bsci-card--amber">
            <h3 className="bsci-card-title">⚠ {c.diaphMistakeTitle}</h3>
            <p className="bsci-card-body">{c.diaphMistake}</p>
          </div>

          <div className="bsci-card">
            <h3 className="bsci-card-title">🗓 {c.diaphPracticeTitle}</h3>
            <p className="bsci-card-body">{c.diaphPractice}</p>
          </div>
        </section>

        {/* Video resources */}
        <div className="bsci-videos">
          <h2 className="bsci-videos-title">{c.videosTitle}</h2>
          <div className="bsci-video-grid">
            {([
              'https://www.youtube.com/results?search_query=breathing+science+nervous+system+vagus+nerve+explained',
              'https://www.youtube.com/results?search_query=nasal+breathing+benefits+nitric+oxide+James+Nestor+science',
              'https://www.youtube.com/results?search_query=heart+rate+variability+HRV+breathing+explained',
              'https://www.youtube.com/results?search_query=Wim+Hof+breathing+science+immune+system+Radboud',
            ] as const).map((href, i) => (
              <a
                key={i}
                className="bsci-video-card"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="bsci-video-play">▶</span>
                <div className="bsci-video-info">
                  <strong>{c.videos[i].title}</strong>
                  <span>{c.videos[i].sub}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="bsci-science-note">{c.scienceNote}</div>

        <button className="bsci-cta" onClick={onContinue ?? onBack}>{c.cta}</button>

      </div>
    </div>
  );
}
