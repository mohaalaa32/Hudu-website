import { Cormorant_Garamond, Jost, Cairo, Aref_Ruqaa } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cairo',
  display: 'swap',
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-aref',
  display: 'swap',
});

export const metadata = {
  title: 'For Huda',
  description: 'A love letter to Huda, in a hundred languages.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} ${cairo.variable} ${arefRuqaa.variable}`}
    >
      <body className="font-sans antialiased selection:bg-gold selection:text-night">
        {children}
      </body>
    </html>
  );
}
