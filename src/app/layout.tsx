import type { Metadata } from 'next';
import LayoutProvider from './LayoutProvider'; // Importamos nuestro proveedor

export const metadata: Metadata = {
  title: 'Mi App Contable',
  description: 'Software de gestión contable',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {/* Envolvemos todo con el LayoutProvider */}
        <LayoutProvider>{children}</LayoutProvider>
      </body>
    </html>
  );
}