import { DM_Serif_Display, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

// DM Serif Display n'existe qu'en graisse 400 (police non variable) ; Source Sans 3 est variable : pas de tableau de graisses.
const display = DM_Serif_Display({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--font-display' });
const body = Source_Sans_3({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#22121A' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="os-skip" href="#main">Aller au contenu</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
