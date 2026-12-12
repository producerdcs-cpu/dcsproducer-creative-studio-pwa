import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";
import "../index.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0, viewport-fit=cover",
      },
      { name: "theme-color", content: "#0A0A0A" },
      {
        name: "description",
        content: "DcsProducer® Creative Studio — Núcleo pessoal com governança AEGIS",
      },
      { title: "DcsProducer® Creative Studio" },
    ],
    links: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#0A0A0A] text-[#F5F5F5]">
        <nav className="flex gap-4 px-4 py-3 text-sm border-b border-[#333] bg-[#0A0A0A]">
          <Link to="/" className="text-[#D4AF37] font-medium">
            Início
          </Link>
          <Link to="/estudio" className="text-[#ccc] hover:text-white">
            Estúdio
          </Link>
          <Link to="/pipeline" className="text-[#ccc] hover:text-white">
            Pipeline
          </Link>
          <Link to="/vitrine" className="text-[#ccc] hover:text-white">
            Vitrine
          </Link>
        </nav>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
