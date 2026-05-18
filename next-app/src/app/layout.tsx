import type { Metadata } from 'next';
import { Cormorant_Garamond, EB_Garamond, Cinzel, Josefin_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AuthProvider } from '@/components/providers/AuthProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { SocialStack } from '@/components/ui/SocialStack';
import { Navbar } from '@/components/layout/Navbar';
import { LoginDialog } from '@/components/auth/LoginDialog';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-cinzel',
  display: 'swap',
});

const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400'],
  variable: '--font-josefin',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Naveen Reddy Marriage Bureau — Est. 2000',
  description:
    'Trusted Reddy matrimony since 2000. Personalised matchmaking with honour, trust and absolute privacy.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ebGaramond.variable} ${cinzel.variable} ${josefinSans.variable}`}
    >
      <head>
        <link rel="preload" href="/assets/Logo-transparent.webp" as="image" fetchPriority="high" />
        <link rel="preload" href="/assets/Temple.webp" as="image" fetchPriority="high" />
      </head>
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <LoginDialog />
          <ToastProvider />
          <SocialStack />
        </AuthProvider>
        {/* Lottie web components — lazy loaded */}
        <Script
          src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://unpkg.com/@dotlottie/player-component@2.7.12/dist/dotlottie-player.js"
          type="module"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
