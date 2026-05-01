import type { Metadata } from 'next';
import { AuthProvider } from '@/lib/auth';
import { ToastProvider } from '@/lib/toast';
import '@/styles/globals.scss';
 
export const metadata: Metadata = {
  title: 'Velo — Analytics Dashboard',
  description: 'SaaS analytics and revenue dashboard',
};
 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
 