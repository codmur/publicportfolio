import { Button, Card } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { seo, GEO_KEYWORDS, SITE_URL, breadcrumbJsonLd } from '#/lib/seo'
import {
	ArrowRight,
	Award,
	Cpu,
	Mail,
	MapPin,
	ShieldCheck,
	CodeXml,
	Server,
	Settings,
	Calendar,
} from "lucide-react";

export const Route = createFileRoute("/about")({
	head: () =>
		seo({
			title: 'Sobre Mí · Trayectoria y Experiencia de Juan Peñalver',
			description:
				'Conoce mi trayectoria profesional como Desarrollador Web & DevOps. Experiencia en integración ERP y desarrollo frontend/backend.',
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

const values = [
	{
		icon: CodeXml,
		title: "Código Limpio & Tipado Seguro",
		desc: "Desarrollo en JavaScript/TypeScript y React con ecosistema TanStack para asegurar flujos de datos consistentes, mantenibles y limpios.",
	},
	{
		icon: Server,
		title: "Integraciones de Sistemas (ERP)",
		desc: "Especialista en sincronización de datos comerciales, inventarios y facturación entre aplicaciones web y sistemas A3ERP o bases SQL.",
	},
	{
		icon: Settings,
		title: "Cultura DevOps & Contenedores",
		desc: "Automatizo la integración y despliegue continuo (CI/CD) con Azure DevOps y Jenkins, aislando entornos mediante Docker.",
	},
	{
		icon: ShieldCheck,
		title: "Metodologías Ágiles",
		desc: "Organizo el ciclo de vida del software con tableros Scrum/Kanban en Jira y bases de conocimiento técnico estructuradas en Notion.",
	},
	{
		icon: Calendar,
		title: "Automatización de Procesos",
		desc: "Diseño e implemento flujos lógicos eficientes utilizando n8n para conectar herramientas y bases de datos relacionales.",
	},
	{
		icon: Award,
		title: "Bases de Datos Relacionales",
		desc: "Diseño consultas y esquemas en motores SQL corporativos, incluyendo SQL Server, PostgreSQL y MySQL, garantizando rendimiento.",
	},
];

function AboutPage() {
	return (
		<main className="min-h-screen bg-background">
			{/* ── Hero ── */}
			<section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-8 sm:pt-24">
				{/* Background decorative glows */}
				<div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,oklch(78.00%_0.1600_225.00/0.12),transparent_65%)]" />
				<div className="pointer-events-none absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,oklch(78.00%_0.1600_225.00/0.08),transparent_65%)]" />

				<div className="relative mx-auto max-w-5xl">
					<div className="grid items-center gap-12 lg:grid-cols-2">
						{/* Text */}
						<div>
							<span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
								<Cpu className="h-3.5 w-3.5" />
								Sobre Mí
							</span>

							<h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
								Trayectoria técnica de{" "}
								<span className="text-primary">
									Juan Peñalver
								</span>
							</h1>

							<p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
								Técnico especializado en el desarrollo y mantenimiento de aplicaciones, así como en integraciones con sistemas empresariales y de gestión. Capaz de crear soluciones escalables y optimizar procesos para mejorar la eficiencia operativa.
							</p>

							<p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
								Con una sólida formación en desarrollo web, me enfoco en solucionar necesidades comerciales reales. He diseñado integraciones críticas de datos entre portales de clientes y A3ERP, administrado servidores SQL empresariales y configurado flujos de integración continua para optimizar el ciclo del código. Actualmente trabajo en Trustyfy, donde desarrollo la interfaz de una wallet y su conexión con blockchain.
							</p>

							<div className="mt-8 flex flex-wrap gap-3">
								<a href="/#contacto">
									<Button
										size="lg"
										className="gap-2 font-semibold text-white"
										style={{
											backgroundColor: "oklch(78.00% 0.1600 225.00)",
											color: "oklch(15% 0.0300 225.00)"
										}}
									>
										Contactar
										<ArrowRight className="h-4 w-4" />
									</Button>
								</a>
								<a href="https://github.com/codmur" target="_blank" rel="noreferrer">
									<Button
										size="lg"
										variant="outline"
										className="gap-2 border-border text-foreground hover:bg-surface-secondary/40 font-semibold"
									>
										<CodeXml className="h-4 w-4" />
										Ver GitHub
									</Button>
								</a>
							</div>
						</div>

						{/* Profile card */}
						<div className="flex justify-center lg:justify-end">
							<Card
								className="w-full max-w-sm overflow-hidden border border-border bg-surface shadow-sm hover:shadow-md transition-shadow"
							>
								{/* Header layout simulating code header */}
								<div className="bg-surface-secondary/60 border-b border-border/60 px-6 py-4 flex items-center justify-between">
									<div className="flex items-center gap-1.5">
										<span className="h-3 w-3 rounded-full bg-red-500/80" />
										<span className="h-3 w-3 rounded-full bg-yellow-500/80" />
										<span className="h-3 w-3 rounded-full bg-emerald-500/80" />
									</div>
									<span className="font-mono text-xs text-muted">perfil.config</span>
								</div>

								<Card.Content className="p-6">
									<p className="text-xs font-bold uppercase tracking-widest text-primary font-mono">
										Desarrollador Web
									</p>
									<h2 className="mt-1 text-xl font-bold text-foreground">
										Juan Peñalver
									</h2>
									<p className="mt-1 text-sm text-muted">
										React · Web3 · Node.js · SQL Server · n8n · DevOps
									</p>

									<div className="mt-5 flex flex-col gap-3">
										<div className="flex items-center gap-2.5 text-sm text-muted">
											<MapPin className="h-4 w-4 flex-shrink-0 text-primary" />
											<span>San Javier, Murcia, España</span>
										</div>
										<div className="flex items-center gap-2.5 text-sm text-muted">
											<Calendar className="h-4 w-4 flex-shrink-0 text-primary" />
											<span>18 Nov, 1998 (Española)</span>
										</div>
										<div className="flex items-center gap-2.5 text-sm text-muted">
											<Award className="h-4 w-4 flex-shrink-0 text-primary" />
											<span>Integraciones A3ERP & SQL Server</span>
										</div>
										<div className="flex items-center gap-2.5 text-sm text-muted">
											<Mail className="h-4 w-4 flex-shrink-0 text-primary" />
											<span>juan.penalver@outlook.com</span>
										</div>
									</div>
								</Card.Content>
							</Card>
						</div>
					</div>
				</div>
			</section>


			{/* ── Principios Profesionales ── */}
			<section className="px-4 py-16 sm:px-8 bg-background">
				<div className="mx-auto max-w-5xl">
					<h2 className="mb-2 text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
						Mis Valores y Métodos
					</h2>
					<p className="mb-10 text-center text-sm text-muted sm:text-base max-w-lg mx-auto">
						Escribo software enfocado en la estabilidad, la organización ágil y la automatización integrada de flujos de negocio.
					</p>

					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{values.map(({ icon: Icon, title, desc }) => (
							<Card key={title} className="border border-border/60 bg-surface">
								<Card.Header className="gap-3 pt-6 px-5">
									<div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
										<Icon className="h-5 w-5" />
									</div>
									<Card.Title className="text-base font-bold">{title}</Card.Title>
								</Card.Header>
								<Card.Content className="pb-6 px-5 pt-2">
									<Card.Description className="text-xs sm:text-sm text-muted leading-relaxed">{desc}</Card.Description>
								</Card.Content>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* ── CTA final ── */}
			<section className="px-4 pb-20 pt-6 sm:px-8">
				<div className="mx-auto max-w-3xl text-center">
					<Card className="overflow-hidden border border-border bg-gradient-to-br from-primary/[0.03] to-indigo-500/[0.03]">
						<Card.Content className="px-6 py-12 sm:px-12">
							<h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
								¿Hablamos de tu próximo proyecto?
							</h2>
							<p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
								Escríbeme para evaluar propuestas de trabajo freelance, colaboraciones full-time o resolver dudas sobre mis integraciones de bases de datos.
							</p>
							<div className="mt-8 flex flex-wrap justify-center gap-3">
								<a href="/#contacto">
									<Button
										size="lg"
										className="gap-2 font-semibold text-white"
										style={{
											backgroundColor: "oklch(78.00% 0.1600 225.00)",
											color: "oklch(15% 0.0300 225.00)"
										}}
									>
										Escribir Mensaje
										<ArrowRight className="h-4 w-4" />
									</Button>
								</a>
								<a href="https://github.com/codmur" target="_blank" rel="noreferrer">
									<Button
										size="lg"
										variant="outline"
										className="gap-2 border-border text-foreground hover:bg-surface-secondary/40 font-semibold"
									>
										<CodeXml className="h-4 w-4" />
										Visitar GitHub
									</Button>
								</a>
							</div>
						</Card.Content>
					</Card>
				</div>
			</section>
		</main>
	);
}
