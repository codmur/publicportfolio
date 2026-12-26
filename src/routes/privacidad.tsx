import { Button, Card } from "@heroui/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Lock, Server, ShieldCheck } from "lucide-react";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/privacidad")({
	head: () =>
		seo({
			title: "Política de Privacidad · Juan Peñalver",
			description:
				"Cómo trato los datos personales que me envías desde este portfolio: finalidad, base legal, conservación y tus derechos según el RGPD.",
			canonicalPath: "/privacidad",
		}),
	component: PrivacidadPage,
});

function PrivacidadPage() {
	return (
		<main className="min-h-screen bg-background px-4 py-12 sm:px-8">
			<div className="mx-auto max-w-4xl animate-[slideUp_0.4s_ease-out]">
				<Link
					to="/"
					className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
				>
					<ArrowLeft className="h-4 w-4" />
					Volver al inicio
				</Link>

				<div className="mb-10">
					<span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
						<ShieldCheck className="h-3.5 w-3.5" />
						Seguridad Garantizada
					</span>
					<h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
						Política de Privacidad
					</h1>
					<p className="mt-2 text-sm text-muted">
						Última actualización: 14 de junio de 2026
					</p>
				</div>

				<div className="space-y-8">
					{/* Card Resumen */}
					<Card className="border-primary/15 bg-gradient-to-br from-primary/5 to-emerald-500/5 p-6">
						<Card.Header className="p-0 gap-2 mb-2 flex items-center">
							<Lock className="h-5 w-5 text-primary" />
							<Card.Title className="text-lg font-bold text-foreground">Compromiso de Confidencialidad</Card.Title>
						</Card.Header>
						<Card.Content className="p-0">
							<p className="text-sm text-muted leading-relaxed">
								Nos tomamos muy en serio la seguridad y confidencialidad de tus datos personales. Conforme al Reglamento General de Protección de Datos (RGPD), esta política describe cómo recopilamos, procesamos y protegemos la información técnica y personal que nos confías, así como tus derechos legales.
							</p>
						</Card.Content>
					</Card>

					{/* Sections */}
					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								1
							</span>
							Responsable del Tratamiento
						</h3>
						<p className="text-sm text-muted leading-relaxed">
							El responsable del tratamiento de sus datos es el propietario de este portfolio web, con dirección de correo electrónico de contacto para protección de datos:{" "}
							<code className="rounded bg-surface-secondary px-1 py-0.5 font-mono text-xs text-foreground">
								juan.penalver@outlook.com
							</code>
							.
						</p>
					</section>

					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								2
							</span>
							¿Qué datos recopilamos y para qué?
						</h3>
						<p className="text-sm text-muted leading-relaxed">
							Recopilamos únicamente la información necesaria para responder consultas y evaluar colaboraciones profesionales:
						</p>
						<ul className="list-disc pl-5 space-y-2 text-sm text-muted">
							<li>
								<strong>Datos de Contacto y Formularios:</strong> Recopilamos tu nombre, correo electrónico y el mensaje que redactes. La finalidad es resolver tus dudas o estudiar propuestas de empleo y proyectos.
							</li>
							<li>
								<strong>Datos de Navegación y Analítica:</strong> Si aceptas el banner de cookies, utilizamos herramientas de analítica y <strong>Microsoft Clarity</strong> para registrar el uso técnico del sitio de forma completamente anónima, con el fin de optimizar el rendimiento de nuestro frontend.
							</li>
						</ul>
					</section>

					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								3
							</span>
							Procesamiento Seguro de Mensajes
						</h3>
						<p className="text-sm text-muted leading-relaxed flex items-start gap-2">
							<Server className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
							<span>
								Para garantizar que tus mensajes lleguen de manera íntegra e instantánea, la transmisión del formulario de contacto se realiza cifrada mediante HTTPS directamente a nuestro buzón de recepción segura. Bajo ningún concepto se comparte o almacena esta información en bases de datos externas para publicidad comercial.
							</span>
						</p>
					</section>

					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								4
							</span>
							Base Legal para el Tratamiento
						</h3>
						<p className="text-sm text-muted leading-relaxed">
							La legitimación para tratar tus datos se basa en:
						</p>
						<ul className="list-disc pl-5 space-y-2 text-sm text-muted">
							<li>
								<strong>Gestión de mensajes y consultas:</strong> Interés legítimo en responder los correos entrantes enviados voluntariamente por el usuario.
							</li>
							<li>
								<strong>Analítica y usabilidad:</strong> Tu consentimiento libre y explícito manifestado al aceptar el banner de cookies.
							</li>
						</ul>
					</section>

					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								5
							</span>
							Conservación de los Datos
						</h3>
						<p className="text-sm text-muted leading-relaxed">
							Los datos de contacto se conservarán durante el periodo que dure la resolución de tu consulta. Si iniciamos una relación profesional o contractual, se guardarán bajo los requisitos de facturación aplicables. Los datos analíticos se conservan durante un máximo de 13 meses de forma anónima.
						</p>
					</section>

					<section className="space-y-4">
						<h3 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								6
							</span>
							Tus Derechos
						</h3>
						<p className="text-sm text-muted leading-relaxed">
							Tienes derecho a acceder, rectificar, suprimir, limitar u oponerte al tratamiento de tus datos personales, así como a la portabilidad de los mismos.
						</p>
						<p className="text-sm text-muted leading-relaxed">
							Para ejercer estos derechos, puedes remitir una solicitud por correo electrónico a:{" "}
							<code className="rounded bg-surface-secondary px-1 py-0.5 font-mono text-xs text-foreground">
								juan.penalver@outlook.com
							</code>
							.
						</p>
					</section>
				</div>

				<div className="mt-12 border-t border-border pt-8 text-center">
					<p className="text-xs text-muted mb-4">
						¿Deseas conocer más sobre el uso de cookies y su gestión en el navegador?
					</p>
					<Link to="/cookies">
						<Button className="bg-primary text-primary-foreground font-semibold hover:opacity-90">
							Ver Política de Cookies
						</Button>
					</Link>
				</div>
			</div>
		</main>
	);
}
