import Link from "next/link";

import { cn } from "@/lib/utils";
import { MovivoLogo } from "@/components/brand/movivo-logo";
import { ArrowIcon, buttonClassName } from "@/components/ui/button";
import theme from "@/components/theme/theme.module.css";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={cn(theme.root, styles.page)}>
      <MovivoLogo className={styles.logo} />
      <p className={theme.eyebrow}>Página não encontrada</p>
      <h1 className={styles.title}>
        O seu próximo movimento <span>é por aqui.</span>
      </h1>
      <Link href="/" className={buttonClassName()}>
        <span>Voltar ao convite</span>
        <ArrowIcon />
      </Link>
    </main>
  );
}
