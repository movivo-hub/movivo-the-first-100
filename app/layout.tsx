import type { Metadata, Viewport } from "next";
import "./globals.css";
import { config } from "@/lib/config";
import { fontVariables } from "@/components/theme/fonts";

const title = "Movivo - The First 100";
const description =
  "Treino e plano alimentar feitos para você, com acompanhamento todos os dias pelo WhatsApp. Musculação, corrida, HYROX ou a combinação que você quiser. Peça o seu convite para os primeiros 100.";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  robots: { index: config.allowIndexing, follow: config.allowIndexing },
  title,
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description:
      "Todo começo tem os seus primeiros. Peça o seu convite para a primeira geração MOVIVO.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "THE FIRST 100 · MOVIVO Founding Members, Class of 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Todo começo tem os seus primeiros. Peça o seu convite.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#03110E",
  width: "device-width",
  initialScale: 1,
};

const restoreGuard = `(function(){try{
var n=performance.getEntriesByType("navigation")[0];
if(!n||n.type!=="back_forward")return;
setTimeout(function(){
var s=document.querySelector(".envelope-seal");
if(!s||!s.disabled)return;
for(var k in s){if(k.indexOf("__react")===0)return;}
var t=+sessionStorage.getItem("movivo-restore-reload")||0;
if(Date.now()-t<15000)return;
sessionStorage.setItem("movivo-restore-reload",String(Date.now()));
location.reload();
},2500);
}catch(e){}})();`;

const noScriptStyle =
  "html{scroll-behavior:auto!important}.invitation-stage{display:none!important}.invitation-gated{position:static!important;height:auto!important;overflow:visible!important}.invitation-gated>[data-invite-root]{display:block!important}";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <body className="invitation-gated">
        <noscript>
          <style>{noScriptStyle}</style>
        </noscript>
        {children}
        <script dangerouslySetInnerHTML={{ __html: restoreGuard }} />
      </body>
    </html>
  );
}
