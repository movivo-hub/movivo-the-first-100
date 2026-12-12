import { cn } from '@/lib/utils';
import theme from '@/components/theme/theme.module.css';
import { fontVariables } from '@/components/theme/fonts';

import {
  BeliefChapter,
  BenefitsChapter,
  EarlyChapter,
  EarnedChapter,
  EssenceChapter,
  ExperienceChapter,
  FoundingChapter,
  JourneyChapter,
  MethodChapter,
} from './chapters';
import { FinalManifesto } from './final-manifesto';
import { InviteMotion } from './invite-motion';
import { JoinChapter } from './join';
import styles from './invite.module.css';

export function Invite() {
  return (
    <div className={cn(theme.root, fontVariables, styles.invite)} data-invite-root="">
      <a href="#join" className={styles.skipLink}>
        Ir para o pedido de acesso
      </a>
      <main id="experience" tabIndex={-1}>
        <EarlyChapter />
        <BeliefChapter />
        <EssenceChapter />
        <ExperienceChapter />
        <JourneyChapter />
        <MethodChapter />
        <FoundingChapter />
        <BenefitsChapter />
        <EarnedChapter />
        <JoinChapter />
      </main>
      <FinalManifesto />
      <InviteMotion />
    </div>
  );
}
