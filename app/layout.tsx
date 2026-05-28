import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VisaRadar - Global Visa Requirements Intelligence Portal',
  description: 'Real-time visa requirements intelligence for 190+ countries',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
