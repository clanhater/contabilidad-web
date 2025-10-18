'use client';

import { usePathname } from 'next/navigation';
import MainLayout from '@/components/MainLayout';

export default function LayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Si estamos en la página de login, no usamos el MainLayout
  const isLoginPage = pathname === '/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  // Para todas las demás páginas, envolvemos el contenido con el MainLayout
  return <MainLayout>{children}</MainLayout>;
}