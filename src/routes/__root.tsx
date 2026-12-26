import { Sidebar } from "@heroui-pro/react/sidebar";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Scripts,
	useNavigate,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import AppSidebar, { SidebarInner } from "../components/AppSidebar";
import CookieBanner from "../components/CookieBanner";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import { useLocale } from "../i18n";
import appCss from "../styles.css?url";
import { personJsonLd, websiteJsonLd } from "../lib/seo";

interface MyRouterContext {
	queryClient: QueryClient;
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved}catch(e){}})();`;

export const Route = createRootRouteWithContext<MyRouterContext>()({
	// Sólo lo que aplica a TODO el sitio. Los meta de SEO por página los genera
	// `seo()` en cada ruta (src/lib/seo.ts) — duplicarlos aquí sólo crea deriva.
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ name: "author", content: "Juan Peñalver" },
			{ name: "theme-color", content: "#0a0a0a" },
			// Fallback por si una ruta no define título propio.
			{ title: "Juan Peñalver | Desarrollador React & DevOps en Murcia" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			// Iconos. El orden importa: los navegadores modernos se quedan con el
			// SVG (escala a cualquier tamaño y se adapta al modo oscuro) y los
			// antiguos caen en el .ico / los PNG.
			{ rel: "icon", href: "/favicon.ico", sizes: "32x32" },
			{ rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
			{ rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
			{ rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
			{ rel: "manifest", href: "/manifest.json" },
			// Los tipos de letra vienen de Google Fonts vía @import en styles.css.
			// El preconnect adelanta el handshake DNS+TLS y recorta el FCP.
			{ rel: "preconnect", href: "https://fonts.googleapis.com" },
			{ rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
		],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(personJsonLd),
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(websiteJsonLd),
			},
			{
				src: "https://proyectos-umami-1e6dfe-157-180-43-140.sslip.io/script.js",
				defer: true,
				"data-website-id": "d8cddd0d-bbdc-4b3a-a1e9-c27481a2370d",
			},
		],
	}),
	shellComponent: RootDocument,
});

// ── Inner layout — needs router context for useNavigate ──────────────────────
function AppLayout({ children }: { children: React.ReactNode }) {
	const navigate = useNavigate();

	return (
		<Sidebar.Provider
			collapsible="icon"
			navigate={(href) => navigate({ to: href as never })}

		>
			{/* Desktop sidebar */}
			<AppSidebar />

			{/* Mobile sheet sidebar */}
			<Sidebar.Mobile>
				<SidebarInner />
			</Sidebar.Mobile>

			{/* Main content */}
			<Sidebar.Main className="flex min-h-screen flex-col">
				{/* Mobile-only top bar with hamburger trigger */}
				<TopBar />
				<div className="flex-1">{children}</div>
				<Footer />
			</Sidebar.Main>
		</Sidebar.Provider>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang={useLocale()} suppressHydrationWarning>
			<head>
				{/* Meta, links y JSON-LD se inyectan desde head() — ver arriba */}
				<HeadContent />
				{/* Debe ir sin defer y antes del body: evita el flash de tema claro */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
			</head>
			<body className="bg-background font-sans antialiased [overflow-wrap:anywhere] selection:bg-primary/40">
				<AppLayout>{children}</AppLayout>
				<CookieBanner />

				{/* No envolver en condicionales: el plugin @tanstack/devtools-vite
				    elimina este bloque del bundle de producción por AST, y una
				    guarda tipo `isDev && (...)` deja sintaxis rota tras el corte. */}
				<TanStackDevtools
					config={{ position: "bottom-right" }}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						TanStackQueryDevtools,
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
