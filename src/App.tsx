import { useEffect } from "react";
import { SiteHeader, SkipLink } from "./components/layout/SiteLayout";
import { EvidenceProvider } from "./components/projects/Evidence";
import { pages, rootPrefix, type Page, type PageId } from "./page-data";
import Home from "./pages/Home";
import Resume from "./pages/Resume";
import DesignSystem from "./pages/DesignSystem";
import Razer from "./pages/projects/Razer";
import CoupangPlay from "./pages/projects/CoupangPlay";
import Balenciaga from "./pages/projects/Balenciaga";
import TarotArchive from "./pages/projects/TarotArchive";
import ServicePlanning from "./pages/projects/ServicePlanning";

declare const __BUILD_VERSION__: string;
const pageComponents: Record<PageId, React.ComponentType> = {
  Home,
  Resume,
  DesignSystem,
  Razer,
  CoupangPlay,
  Balenciaga,
  TarotArchive,
  ServicePlanning,
};
export { pages };
export function App({ page }: { page: Page }) {
  const PageComponent = pageComponents[page.id];
  const prefix = rootPrefix(page);
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        {page.meta.map((meta) => (
          <meta key={"name" in meta ? meta.name : "viewport"} {...meta} />
        ))}
        <title>{page.title}</title>
        {page.styles.map((href) => (
          <link
            key={href}
            rel="stylesheet"
            href={prefix + href + "?v=" + __BUILD_VERSION__}
          />
        ))}
        <script src={prefix + "js/portfolio.js?v=" + __BUILD_VERSION__} defer />
      </head>
      <body className={page.bodyClass} data-page={page.id}>
        <SkipLink target={page.id === "Home" ? "#home" : "#content"} />
        <SiteHeader page={page} />
        <EvidenceProvider>
          <PageComponent />
        </EvidenceProvider>
      </body>
    </html>
  );
}
