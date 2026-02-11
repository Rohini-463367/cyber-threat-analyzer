import type {Metadata} from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase';
import { Toaster } from '@/components/ui/toaster';
import { AuthInitializer } from '@/components/auth-initializer';

export const metadata: Metadata = {
  title: 'Cyber Threat Analyzer | Intelligence Feed',
  description: 'Big Data Cybersecurity Blog Analyzer and Threat Visualization',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-secondary selection:text-secondary-foreground">
        <FirebaseClientProvider>
          <AuthInitializer>
            {children}
          </AuthInitializer>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
