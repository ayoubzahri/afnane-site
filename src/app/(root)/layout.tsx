import type { ReactNode } from "react";

export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ background: "#0F0E0C", color: "#EED7AA", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
