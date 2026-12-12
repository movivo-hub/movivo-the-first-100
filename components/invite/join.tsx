'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { flattenError } from 'zod';

import { cn } from '@/lib/utils';
import { config } from '@/lib/config';
import { formatPhone } from '@/lib/phone';
import { applicationSchema } from '@/lib/validation';
import { submitToGoogleSheets } from '@/lib/google-sheets';
import { useHydrated } from '@/lib/use-hydrated';
import { TRIAL_DAYS } from '@/lib/pricing';
import { Checkbox } from '@/components/ui/checkbox';
import { DateField } from '@/components/ui/date-field';

import theme from '@/components/theme/theme.module.css';
import { ArrowIcon, buttonClassName } from '@/components/ui/button';
import { FoundingPass } from '@/components/brand/founding-pass';

import styles from './join.module.css';

type Errors = Record<string, string[] | undefined>;

const NEXT_STEPS = [
  {
    title: 'Você pede o convite',
    text: 'Nome, data de nascimento e WhatsApp. Só isso.',
  },
  {
    title: 'A MOVIVO confirma o seu lugar',
    text: 'A confirmação chega pelo WhatsApp, na ordem dos pedidos.',
  },
  {
    title: 'Você começa',
    text: `Responde a anamnese, recebe treino e plano alimentar e tem ${TRIAL_DAYS} dias grátis para viver a experiência inteira.`,
  },
] as const;

const CONSENT_TEXT =
  'Concordo em fornecer meus dados para contato sobre o acesso antecipado à MOVIVO e confirmo que tenho 18 anos ou mais.';

function utmValue(params: URLSearchParams, key: string) {
  return params.get(key)?.slice(0, 300) || '';
}

function Success({ duplicate }: { duplicate: boolean }) {
  return (
    <div className={styles.success} role="status">
      <div className={styles.successCopy}>
        <p className={styles.receivedTag}>
          <span aria-hidden="true" />
          Pedido de acesso recebido
        </p>
        <h2 id="success-title" tabIndex={-1} className={styles.successTitle}>
          Você chegou <span className={styles.accent}>cedo.</span>
        </h2>
        <p className={styles.successLead}>
          {duplicate
            ? 'Este WhatsApp já estava na lista. O seu lugar continua guardado.'
            : 'O seu pedido entrou na lista dos primeiros. A confirmação chega pelo WhatsApp.'}
        </p>
        <p className={styles.successText}>
          Enquanto isso, entre no grupo dos Founding Members para acompanhar a abertura de perto e
          falar direto com os fundadores.
        </p>
        <div className={styles.successActions}>
          <a
            className={buttonClassName()}
            href={config.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Entrar no grupo dos Founding Members</span>
            <ArrowIcon />
          </a>
          <a
            className={styles.instagram}
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Seguir {config.instagramHandle} no Instagram
          </a>
        </div>
        <p className={styles.successNote}>
          Cadastro recebido. A participação é confirmada pela MOVIVO.
        </p>
      </div>
      <div className={styles.successPass}>
        <FoundingPass received />
      </div>
    </div>
  );
}

export function JoinChapter() {
  const hydrated = useHydrated();
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState<{ duplicate: boolean } | null>(null);
  const locked = useRef(false);

  useEffect(() => {
    if (!success) return;
    const root = document.documentElement;
    root.classList.add('application-done');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('success-title')?.focus({ preventScroll: true });
    import('gsap/ScrollTrigger')
      .then(({ ScrollTrigger }) => ScrollTrigger.refresh())
      .catch(() => {});
    return () => root.classList.remove('application-done');
  }, [success]);

  async function submit(input: unknown) {
    if (locked.current) return;
    const parsed = applicationSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(flattenError(parsed.error).fieldErrors);
      setMessage('Confira os campos indicados.');
      const name = parsed.error.issues[0]?.path[0];
      requestAnimationFrame(() => document.getElementById(String(name))?.focus());
      return;
    }
    setErrors({});
    setMessage('');
    locked.current = true;
    setLoading(true);
    const params = new URLSearchParams(location.search);
    let referrer = '';
    try {
      referrer = document.referrer ? new URL(document.referrer).origin : '';
    } catch {
      referrer = '';
    }
    try {
      if (!config.registrationEndpoint) {
        throw new Error(
          'O cadastro está temporariamente indisponível. Tente novamente em alguns instantes.',
        );
      }
      const data = await submitToGoogleSheets(config.registrationEndpoint, {
        ...parsed.data,
        consent: true,
        consent_version: config.consentVersion,
        utm_source: utmValue(params, 'utm_source'),
        utm_medium: utmValue(params, 'utm_medium'),
        utm_campaign: utmValue(params, 'utm_campaign'),
        utm_content: utmValue(params, 'utm_content'),
        referrer,
      });
      setSuccess({ duplicate: data.duplicate });
    } catch (error) {
      const text =
        error instanceof Error && error.name !== 'TimeoutError' && error.name !== 'TypeError'
          ? error.message
          : 'Não conseguimos registrar agora. Tente novamente em alguns segundos.';
      setMessage(text);
    } finally {
      locked.current = false;
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit({ ...Object.fromEntries(new FormData(event.currentTarget)), consent });
  }

  return (
    <section
      id="join"
      className={cn(styles.join, success && styles.joinDone)}
      aria-labelledby={success ? 'success-title' : 'join-title'}
      data-progress=""
      data-join-section=""
    >
      <div className={styles.inner}>
        {success ? (
          <Success duplicate={success.duplicate} />
        ) : (
          <div className={styles.layout}>
            <header className={styles.header}>
              <div className={styles.chapterTop}>
                <p className={theme.eyebrow}>07 · O seu próximo movimento</p>
                <p className={styles.chapterRight}>Limitado a {config.totalSpots}</p>
              </div>
              <h2 id="join-title" className={styles.title}>
                Peça o seu <span className={styles.accent}>acesso.</span>
              </h2>
              <p className={styles.lead}>
                Os primeiros {config.totalSpots} entram antes de todo mundo. Leva menos de um
                minuto e não custa nada.
              </p>
              <ol className={styles.steps}>
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepText}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </header>

            <form
              method="post"
              action={config.registrationEndpoint || undefined}
              onSubmit={onSubmit}
              noValidate
              className={styles.form}
            >
              <div className={styles.formHead}>
                <span className={styles.formKicker}>O seu convite começa aqui</span>
              </div>

              <div className={styles.field}>
                <label htmlFor="full_name">Nome completo</label>
                <input
                  id="full_name"
                  name="full_name"
                  placeholder="Seu nome e sobrenome"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  required
                  maxLength={120}
                  aria-invalid={!!errors.full_name}
                  aria-describedby={errors.full_name ? 'name-error' : undefined}
                />
                {errors.full_name ? (
                  <p className={styles.error} id="name-error">
                    {errors.full_name[0]}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="birth_date">Data de nascimento</label>
                <DateField
                  id="birth_date"
                  name="birth_date"
                  invalid={!!errors.birth_date}
                  describedBy="birth-date-note"
                />
                <p id="birth-date-note" className={errors.birth_date ? styles.error : styles.note}>
                  {errors.birth_date?.[0] || 'A primeira geração é para maiores de 18 anos.'}
                </p>
              </div>

              <div className={styles.field}>
                <label htmlFor="phone">WhatsApp</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  enterKeyHint="send"
                  onChange={(event) => {
                    event.currentTarget.value = formatPhone(event.currentTarget.value);
                  }}
                  placeholder="(11) 99999-9999"
                  maxLength={20}
                  required
                  aria-invalid={!!errors.phone}
                  aria-describedby="phone-note"
                />
                <p id="phone-note" className={errors.phone ? styles.error : styles.note}>
                  {errors.phone?.[0] || 'É por aqui que a MOVIVO confirma o seu lugar.'}
                </p>
              </div>

              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="company">Deixe este campo em branco</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div className={styles.consent}>
                <Checkbox
                  className={cn(styles.checkbox, 'js-consent')}
                  id="consent"
                  name="consent"
                  checked={consent}
                  disabled={!hydrated}
                  onCheckedChange={(value) => setConsent(value === true)}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                />
                <noscript>
                  <style>{'.js-consent,.js-consent-label{display:none!important}'}</style>
                  <input
                    type="checkbox"
                    id="consent-fallback"
                    name="consent"
                    required
                    aria-label="Consentimento para contato e confirmação de idade"
                  />
                  <label htmlFor="consent-fallback">{CONSENT_TEXT}</label>
                </noscript>
                <label className="js-consent-label" htmlFor="consent">
                  {CONSENT_TEXT}
                </label>
              </div>
              {errors.consent ? (
                <p className={styles.error} id="consent-error">
                  {errors.consent[0]}
                </p>
              ) : null}

              <p className={styles.submitError} role="alert">
                {message}
              </p>

              <button
                type="submit"
                className={buttonClassName({ width: 'full', className: styles.submit })}
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className={styles.loader} aria-hidden="true" />
                    <span>Registrando o seu pedido</span>
                  </>
                ) : (
                  <>
                    <span>Quero estar entre os {config.totalSpots}</span>
                    <ArrowIcon />
                  </>
                )}
              </button>
              <p className={styles.formFoot}>
                Sem cartão. Sem cobrança. Os seus dados servem só para o contato sobre o convite.
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
