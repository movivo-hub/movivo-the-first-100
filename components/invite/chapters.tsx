import Image from 'next/image';

import { cn } from '@/lib/utils';
import { config } from '@/lib/config';
import { movivoAssets } from '@/lib/assets';
import { CREF_LOOKUP_URL, RESPONSIBLE_PROFESSIONAL, crefLabel } from '@/lib/professional';
import { LOWEST_MONTHLY_CENTS, TRIAL_DAYS, formatBRL } from '@/lib/pricing';
import theme from '@/components/theme/theme.module.css';
import { IPhone } from '@/components/mockups/iphone';
import { ScriptedChat } from '@/components/mockups/scripted-chat';
import { FoundingPass } from '@/components/brand/founding-pass';
import { MovivoSymbol } from '@/components/brand/movivo-logo';
import { AdjustScreen, AnamnesisScreen, PlanScreen } from '@/components/mockups/screens';
import { HERO_CHAT, MEAL_ADAPT_CHAT } from '@/components/mockups/chat-scripts';

import styles from './invite.module.css';

function ChapterTop({ left, right }: { left: string; right: string }) {
  return (
    <div className={styles.chapterTop}>
      <p className={theme.eyebrow}>{left}</p>
      <p className={styles.chapterRight}>{right}</p>
    </div>
  );
}

export function EarlyChapter() {
  return (
    <section
      id="early"
      className={cn(styles.chapter, styles.early, theme.themeLight)}
      data-progress=""
    >
      <div className={styles.inner}>
        <ChapterTop left="MOVIVO · Convite especial" right="01 · O começo" />
        <div className={styles.earlyHeading}>
          <span className={styles.earlySide}>Founding {config.totalSpots}</span>
          <h1 id="early-title" tabIndex={-1} className={styles.earlyTitle} data-reveal="">
            Você está
            <br />
            entre os
            <br />
            <span className={styles.coral}>primeiros.</span>
          </h1>
        </div>
        <div className={styles.earlyCopy}>
          <span className={styles.cross} aria-hidden="true">
            +
          </span>
          <div>
            <p>
              Este convite é para quem quer começar antes: antes do lançamento e antes de a MOVIVO
              abrir para todo mundo.
            </p>
            <p className={styles.earlyEmphasis}>
              Os primeiros {config.totalSpots} vão começar antes e construir a MOVIVO com a gente.
              Um desses lugares pode ser seu.
            </p>
          </div>
          <a className={styles.roundLink} href="#first100" aria-label="Conhecer os First 100">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 4v11.5M5.5 11 10 15.5 14.5 11" />
            </svg>
          </a>
        </div>
        <div id="first100" className={styles.hundred}>
          <div className={styles.hundredNumber} aria-hidden="true" data-hundred="">
            100
            <span className={styles.hundredLine} data-hundred-line="" />
          </div>
          <div className={styles.hundredCaption}>
            <h2>
              The First <span>{config.totalSpots}</span>
            </h2>
            <p>
              Não buscamos milhões agora. Buscamos as primeiras {config.totalSpots} pessoas que
              querem construir isso com a gente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PAIN = [
  'Começa a segunda com tudo.',
  'Na quarta, a agenda aperta.',
  'Na outra semana, a dieta já ficou para trás.',
  'No mês seguinte, recomeça do zero.',
] as const;

export function BeliefChapter() {
  return (
    <section id="belief" className={cn(styles.chapter, styles.belief)} data-progress="">
      <div className={styles.inner}>
        <ChapterTop left="02 · O que nos move" right="Potencial → movimento" />
        <h2 className={styles.manifesto}>
          <span data-reveal="">Potencial</span>
          <span data-reveal="">não muda nada</span>
          <span data-reveal="" className={styles.outlined}>
            parado<span className={styles.coral}>.</span>
          </span>
        </h2>
        <div className={styles.painGrid}>
          <p className={styles.painKicker}>Você conhece essa história.</p>
          <ol className={styles.painList}>
            {PAIN.map((line) => (
              <li key={line} data-reveal="">
                {line}
              </li>
            ))}
          </ol>
          <div className={styles.painAnswer} data-reveal="">
            <p>
              O problema nunca foi falta de vontade. Foi fazer tudo sozinho, com um plano que não
              acompanha a sua vida.
            </p>
            <p className={styles.painStrong}>
              Você não precisa chegar ao seu máximo. Precisa de alguém que continue com você.
            </p>
          </div>
        </div>
        <div className={styles.track} aria-hidden="true">
          <i data-track-dot="" />
        </div>
      </div>
    </section>
  );
}

const DELIVERS = [
  {
    title: 'Treino feito para você',
    text: 'Musculação, corrida, HYROX ou a combinação que você quiser, periodizado para o seu objetivo e o seu tempo.',
  },
  {
    title: 'Plano alimentar incluso',
    text: 'Com a comida que você gosta, metas claras e registro das refeições numa foto.',
  },
  {
    title: 'Acompanhamento todos os dias',
    text: 'Treino do dia, ajustes quando a semana sai do roteiro e respostas a qualquer hora.',
  },
  {
    title: 'Evolução que você enxerga',
    text: 'Check-in toda semana, relatório todo mês e reavaliação completa a cada ciclo.',
  },
] as const;

const MODALITIES = [
  { name: 'Musculação', src: movivoAssets.photos.strength, position: '30% 50%' },
  { name: 'Corrida', src: movivoAssets.photos.running, position: '45% 60%' },
  { name: 'HYROX', src: movivoAssets.photos.hyrox, position: '40% 55%' },
  { name: 'Híbrido', src: movivoAssets.photos.hybrid, position: '45% 50%' },
] as const;

export function EssenceChapter() {
  return (
    <section id="movivo" className={cn(styles.chapter, styles.essence)} data-progress="">
      <div className={styles.inner}>
        <ChapterTop left="03 · A essência" right="Feito para mover você" />
        <div className={styles.essenceGrid}>
          <h2 className={styles.essenceTitle} data-reveal="">
            Movimento
            <br />
            <span className={styles.plus}>+</span> vivo<span className={styles.pulso}>.</span>
          </h2>
          <div className={styles.essenceCopy}>
            <p className={styles.large}>
              A MOVIVO monta o seu treino e o seu plano alimentar e acompanha você todos os dias,
              até o que era esforço virar rotina.
            </p>
            <ul className={styles.delivers}>
              {DELIVERS.map((item) => (
                <li key={item.title} data-reveal="">
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className={styles.modalities} aria-label="Modalidades">
          {MODALITIES.map((modality) => (
            <li key={modality.name} className={styles.modality} data-reveal="">
              <Image
                src={modality.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className={styles.modalityPhoto}
                style={{ objectPosition: modality.position }}
              />
              <span>{modality.name}</span>
            </li>
          ))}
        </ul>
        <p className={styles.modalitiesNote}>
          No híbrido, você combina as modalidades que quiser. Treino, recuperação e alimentação
          trabalham juntos.
        </p>
        <div className={styles.whatsappWord} data-reveal="">
          <span>No seu</span>
          <strong>
            WhatsApp<span className={styles.pulso}>.</span>
          </strong>
        </div>
      </div>
    </section>
  );
}

export function ExperienceChapter() {
  return (
    <section
      id="experience-product"
      className={cn(styles.chapter, styles.experience)}
      data-progress=""
    >
      <div className={cn(styles.inner, styles.experienceGrid)}>
        <div className={styles.experienceCopy}>
          <ChapterTop left="04 · A experiência" right="Uma nova forma de ser acompanhado" />
          <h2 className={styles.title} data-reveal="">
            Seu treino e a sua dieta. <span className={styles.pulso}>Na sua conversa.</span>
          </h2>
          <p className={styles.experienceSub}>
            Sem baixar outro aplicativo.
            <br />
            Sem pagar caro por acompanhamento de qualidade.
            <br />
            Sem precisar recomeçar sozinho.
          </p>
          <ul className={styles.experiencePoints}>
            <li>Pediu para trocar um exercício? O protocolo é atualizado.</li>
            <li>Mandou a foto do almoço? Calorias e macros voltam na hora.</li>
            <li>Acabou um ingrediente? Você recebe uma refeição equivalente.</li>
          </ul>
          <a className={styles.textLink} href="#join">
            Quero viver essa experiência
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11.5M11 5.5 15.5 10 11 14.5" />
            </svg>
          </a>
        </div>
        <div className={styles.phones}>
          <figure className={cn(styles.phoneMain)}>
            <IPhone time="12:49" className={styles.phone}>
              <ScriptedChat
                items={HERO_CHAT}
                initial={4}
                label="Conversa ilustrativa com a MOVIVO no WhatsApp"
              />
            </IPhone>
          </figure>
          <figure className={styles.phoneSide}>
            <IPhone time="07:11" className={styles.phone}>
              <ScriptedChat
                items={MEAL_ADAPT_CHAT}
                initial={1}
                label="Conversa ilustrativa: adaptar uma refeição"
              />
            </IPhone>
          </figure>
          <p className={styles.phonesCaption}>Conversas ilustrativas</p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: 'Você conta sobre você',
    text: 'Uma anamnese completa: objetivo, rotina, modalidades, experiência, alimentação e saúde.',
  },
  {
    title: 'O seu plano é montado',
    text: 'Treino periodizado e plano alimentar feitos para você, entregues em PDF no seu WhatsApp.',
  },
  {
    title: 'O dia a dia acontece na conversa',
    text: 'Treino do dia, registro de treinos e refeições, trocas de exercício e dúvidas a qualquer hora.',
  },
  {
    title: 'A semana se ajusta à sua vida',
    text: 'Dormiu mal, a agenda apertou, apareceu um desconforto: o treino e a alimentação se adaptam.',
  },
  {
    title: 'Você vê a evolução',
    text: 'Check-in todo domingo, relatório mensal em PDF e reavaliação a cada ciclo, com um novo plano para a próxima fase.',
  },
] as const;

export function JourneyChapter() {
  return (
    <section className={cn(styles.chapter, styles.journey, theme.themeLight)}>
      <div className={cn(styles.inner, styles.journeyGrid)}>
        <div className={styles.journeyHeading}>
          <p className={theme.eyebrow}>Do primeiro oi ao próximo nível</p>
          <h2 className={styles.title} data-reveal="">
            Feito para seguir <span className={styles.coral}>com você.</span>
          </h2>
          <div className={styles.devices} aria-hidden="true">
            <IPhone time="19:30" className={cn(styles.device, styles.deviceLeft)}>
              <AnamnesisScreen />
            </IPhone>
            <IPhone time="18:40" className={cn(styles.device, styles.deviceCenter)}>
              <PlanScreen />
            </IPhone>
            <IPhone time="07:14" className={cn(styles.device, styles.deviceRight)}>
              <AdjustScreen />
            </IPhone>
          </div>
        </div>
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step} data-step="">
              <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const METHOD = [
  {
    word: 'Tecnologia',
    mark: '×',
    text: 'Agentes especialistas disponíveis a qualquer hora, para o acompanhamento caber no seu dia.',
  },
  {
    word: 'Ciência',
    mark: '×',
    text: 'Metodologia de treino e nutrição baseada em evidências, em cada decisão.',
  },
  {
    word: 'Humano',
    mark: '.',
    text: 'Regras definidas por profissionais, com avaliação humana quando importa.',
  },
] as const;

export function MethodChapter() {
  const professional = RESPONSIBLE_PROFESSIONAL;
  return (
    <section id="method" className={cn(styles.chapter, styles.method)} data-progress="">
      <div className={styles.inner}>
        <ChapterTop left="05 · A base de tudo" right="Intenção em cada decisão" />
        <div className={styles.methodWords}>
          {METHOD.map((item) => (
            <div key={item.word} data-reveal="">
              <h2>
                {item.word}
                <span>{item.mark}</span>
              </h2>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.methodFoot}>
          <article className={styles.leo}>
            <div className={styles.leoPhoto}>
              <Image
                src={movivoAssets.leonardo}
                alt={`${professional.fullName}, ${professional.role.toLowerCase()} da MOVIVO`}
                fill
                sizes="160px"
              />
            </div>
            <div className={styles.leoInfo}>
              <p className={styles.leoKicker}>Método estruturado por</p>
              <p className={styles.leoName}>{professional.fullName}</p>
              <p className={styles.leoRole}>
                {professional.position} · {professional.profession}
              </p>
              <a className={styles.leoCref} href={CREF_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
                {crefLabel(professional)}
              </a>
            </div>
          </article>
          <p className={styles.transparency}>
            <strong>Com transparência:</strong> quem conversa com você pelo WhatsApp são os agentes
            especialistas da MOVIVO, um time de inteligência artificial treinado por profissionais.
            Eles estão disponíveis a qualquer hora, sempre seguindo a metodologia e as regras
            definidas por profissionais.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FoundingChapter() {
  return (
    <section id="founding" className={cn(styles.chapter, styles.founding)} data-progress="">
      <div className={styles.foundingGlow} aria-hidden="true" />
      <div className={styles.inner}>
        <ChapterTop left="06 · A primeira geração" right={`Limitado a ${config.totalSpots}`} />
        <div className={styles.foundingGrid}>
          <div>
            <p className={styles.foundingKicker}>Origem. Pertencimento. História.</p>
            <h2 className={styles.poster} data-reveal="">
              O começo <br />
              tem nome.
            </h2>
            <p className={styles.foundingLead}>
              MOVIVO Founding Members.
              <br />A primeira geração de algo em movimento.
            </p>
          </div>
          <div className={styles.passScene}>
            <FoundingPass />
            <p className={styles.passCaption}>Um status de origem. Não um número.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    title: `${TRIAL_DAYS} dias para viver tudo`,
    text: 'Treino, plano alimentar e acompanhamento completos, grátis, sem cartão e sem cobrança automática.',
  },
  {
    title: 'Acesso antecipado',
    text: 'Você começa antes da abertura oficial, enquanto o convite está fechado para o público.',
  },
  {
    title: 'Founding Member',
    text: 'Um status reservado à primeira geração, que fica registrado com o seu nome.',
  },
  {
    title: 'Voz no produto',
    text: 'O que você sugerir chega direto em quem decide as próximas versões da MOVIVO.',
  },
  {
    title: 'Grupo privado',
    text: 'Contato direto com os fundadores e com os outros membros da primeira geração.',
  },
  {
    title: 'Futuros marcos',
    text: 'Reconhecimento especial e benefícios exclusivos nos marcos que a MOVIVO alcançar.',
  },
] as const;

export function BenefitsChapter() {
  return (
    <section className={cn(styles.chapter, styles.benefits, theme.themeLight)}>
      <div className={cn(styles.inner, styles.benefitsGrid)}>
        <div className={styles.benefitsIntro}>
          <p className={theme.eyebrow}>Este é o começo</p>
          <h2 className={styles.title} data-reveal="">
            Você não está entrando em uma <span className={styles.coral}>lista de espera.</span>
          </h2>
          <p className={styles.benefitsLead}>
            Você está entrando para a primeira geração da MOVIVO, com o que é reservado a quem
            chegou primeiro.
          </p>
        </div>
        <ol className={styles.benefitsList}>
          {BENEFITS.map((benefit, index) => (
            <li key={benefit.title} data-reveal="">
              <span className={styles.benefitIndex}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
              <span className={styles.benefitPlus} aria-hidden="true">
                +
              </span>
            </li>
          ))}
        </ol>
        <p className={styles.priceNote}>
          Depois dos {TRIAL_DAYS} dias, você só continua se quiser. Planos a partir de{' '}
          {formatBRL(LOWEST_MONTHLY_CENTS)} por mês.
        </p>
      </div>
    </section>
  );
}

export function EarnedChapter() {
  return (
    <div className={styles.earned}>
      <section className={cn(styles.chapter, styles.earnedBuy, theme.themeLight)}>
        <div className={styles.inner}>
          <p className={theme.eyebrow}>Nem tudo tem um preço</p>
          <h2 className={styles.poster} data-reveal="">
            Algumas coisas
            <br />
            você pode
            <br />
            <span className={styles.muted}>comprar.</span>
          </h2>
        </div>
      </section>
      <section className={cn(styles.chapter, styles.earnedGain)}>
        <div className={styles.inner}>
          <span className={styles.earnedLine} aria-hidden="true" />
          <h2 className={styles.poster} data-reveal="">
            Outras
            <br />
            você precisa
            <br />
            <span className={styles.pulso}>conquistar.</span>
          </h2>
          <p className={styles.earnedMeta}>
            <MovivoSymbol className={styles.earnedSymbol} />
            Founding Member · Class of {config.memberClass}
          </p>
        </div>
      </section>
    </div>
  );
}
