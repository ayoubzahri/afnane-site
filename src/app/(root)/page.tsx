import type { Metadata } from "next";
import { basePath } from "@/lib/links";

export const metadata: Metadata = {
  title: "Centre islamique et culturel Afnane",
  robots: { index: false },
};

// afnane.lu/ → langue mémorisée si le visiteur en a choisi une, sinon /fr/.
// La langue du navigateur est seulement proposée (bandeau), jamais imposée.
const script = `(function(){var l="fr";try{var s=localStorage.getItem("afnane-langue");if(s&&/^(fr|ar|en|bs|lb)$/.test(s))l=s;}catch(e){}location.replace("${basePath}/"+l+"/");})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${basePath}/fr/`} />
      </noscript>
      <p style={{ padding: "2rem", textAlign: "center" }}>
        <a href={`${basePath}/fr/`} style={{ color: "#EED7AA" }}>
          Centre islamique et culturel Afnane
        </a>
      </p>
    </>
  );
}
