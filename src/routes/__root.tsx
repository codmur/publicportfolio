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
import appCss from "../styles.css?url";
import { organizationJsonLd } from "../lib/seo";

interface MyRouterContext {
	queryClient: QueryClient;
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;var iconPath='/logojuan.png';var fav=document.querySelector('link[rel="icon"]');if(fav){fav.href=iconPath}var fav2=document.querySelector('link[rel="shortcut icon"]');if(fav2){fav2.href=iconPath}}catch(e){}})();`;

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Juan Peñalver | Desarrollador React en Murcia y Zona Costa | Web & DevOps" },
			{
				name: "description",
				content:
					"Portfolio profesional de Juan Peñalver, Desarrollador React en Murcia y DevOps. Especialista en desarrollo web, integraciones empresariales, Node.js y automatizaciones para la zona de costa y levante.",
			},
			{
				name: "keywords",
				content: "desarrollador react murcia, programador react murcia, desarrollador web murcia, experto react, frontend murcia, desarrollador zona costa, full stack costa calida, react, node.js, typescript, tailwind, devops, integraciones"
			},
			{ name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large" },
			{ name: "geo.region", content: "ES-MC" },
			{ name: "geo.placename", content: "San Javier, Murcia, Costa Cálida, España" },
			{ name: "geo.position", content: "37.8063;-0.8374" },
			{ name: "ICBM", content: "37.8063, -0.8374" },
		],
		links: [{ rel: "stylesheet", href: appCss }],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(organizationJsonLd),
			},
			{
				src: "https://proyectos-umami-1e6dfe-157-180-43-140.sslip.io/script.js",
				defer: true,
				"data-website-id": "d8cddd0d-bbdc-4b3a-a1e9-c27481a2370d"
			}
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
		<html lang="es" suppressHydrationWarning>
			<head>
				{/* JSON-LD is now injected via the head() config */}
				<HeadContent />
				<link rel="shortcut icon" href="/logojuan.png" />
				<link rel="icon" type="image/png" href="/logojuan.png" />
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
			</head>
			<body className="bg-background font-sans antialiased [overflow-wrap:anywhere] selection:bg-[oklch(62%_0.18_295/0.2)]">
				<AppLayout>{children}</AppLayout>
				<CookieBanner />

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
