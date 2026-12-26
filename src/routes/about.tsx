import { createFileRoute } from "@tanstack/react-router";
import { seo, GEO_KEYWORDS, SITE_URL, breadcrumbJsonLd } from '#/lib/seo'
import { AboutPage } from "#/components/AboutPage";

export const Route = createFileRoute("/about")({
	head: () =>
		seo({
			title: 'Sobre mí · Trayectoria de Juan Peñalver, dev & DevOps',
			description:
				'Mi trayectoria como desarrollador web y DevOps: formación DAW, experiencia en JNC y NTT Data, integraciones ERP y desarrollo frontend y backend.',
			keywords: `trayectoria desarrollador, Juan Peñalver, DAW, IES Dos Mares, JNC, NTT Data, ${GEO_KEYWORDS}`,
			canonicalPath: '/about',
			type: 'profile',
			jsonLd: breadcrumbJsonLd([
				{ name: 'Inicio', url: `${SITE_URL}/` },
				{ name: 'Sobre mí', url: `${SITE_URL}/about` },
			]),
		}),
	component: AboutPage,
});
