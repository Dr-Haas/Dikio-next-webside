import type { Metadata } from 'next';
import dynamic from 'next/dynamic';

const LegalOps = dynamic(() => import('@/pages/LegalOps'), { ssr: true });

export const metadata: Metadata = {
  title: 'Dikio · Audit LegalOps — Studio d\'opérations IA',
  description: "Le seul audit opérationnel 100% indépendant pour cabinets d'avocats. Pas de logiciel à vendre. Un diagnostic objectif pour décider en connaissance de cause.",
  keywords: "legalops, audit cabinet avocats, diagnostic opérationnel, legaltech indépendant, cahier des charges IT cabinet, dikio",
};

export default function HomePage() {
  return <LegalOps />;
}
