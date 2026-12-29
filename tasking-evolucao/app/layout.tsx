import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Tasking • Seu dia organizado",
  description:
    "Transforme um pedido em uma agenda interativa. Experimente sem cadastro.",
  icons: { icon: "/tasking-icone.svg" },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
