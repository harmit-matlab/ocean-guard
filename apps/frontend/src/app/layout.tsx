import './global.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { SonnerToaster, Toaster } from '@/components';

export const metadata = {
  title: 'OceanGuard — Save Our Oceans',
  description:
    'OceanGuard is a nonprofit dedicated to protecting marine ecosystems, cleaning coastlines, and preserving ocean biodiversity for future generations.',
  icons: {
    icon: ['/icons/favicon.ico', '/icon.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <LanguageProvider>
            {children}
            <SonnerToaster />
            <Toaster />
          </LanguageProvider>
        </QueryProvider>
      </body>
    </html>
  );
}