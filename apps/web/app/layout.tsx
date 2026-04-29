import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata = {
  title: "Support Desk Mini",
  description: "A small ticket management workspace.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
