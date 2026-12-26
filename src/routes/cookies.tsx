import { Button, Card } from "@heroui/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	Cookie,
	RefreshCw,
	Settings,
	ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/cookies")({
	head: () =>
		seo({
			title: "Política de Cookies · Juan Peñalver",
			description:
				"Qué cookies usa este portfolio, para qué sirven y cómo revocar tu consentimiento en cualquier momento. Analítica sin datos personales.",
			canonicalPath: "/cookies",
		}),
	component: CookiesPage,
});

function CookiesPage() {
	const [resetStatus, setResetStatus] = useState(false);

	const handleResetConsent = () => {
		localStorage.removeItem("cookie-consent");
		setResetStatus(true);
		setTimeout(() => {
			window.location.reload();
		}, 1000);
	};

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
						<Cookie className="h-3.5 w-3.5" />
						Configuración de Privacidad
					</span>
					<h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
						Política de Cookies
					</h1>
					<p className="mt-2 text-sm text-muted">
						Última actualización: 14 de junio de 2026
					</p>
				</div>

				<div className="space-y-8">
					{/* Introducción */}
					<section className="space-y-4">
						<h2 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								1
							</span>
							¿Qué son las cookies?
						</h2>
						<p className="text-sm text-muted leading-relaxed">
							Una cookie es un pequeño fragmento de texto que los sitios web envían al navegador y que permite que el sitio recuerde información sobre tu visita, como tu idioma preferido y otras opciones, con el fin de facilitar tu navegación técnica en futuras sesiones.
						</p>
					</section>

					{/* Tipos de cookies */}
					<section className="space-y-4">
						<h2 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								2
							</span>
							¿Qué cookies utiliza este sitio web?
						</h2>
						<p className="text-sm text-muted leading-relaxed">
							En este portfolio utilizamos cookies de carácter técnico para garantizar la navegación y cookies analíticas para evaluar el rendimiento de la plataforma:
						</p>

						<div className="grid gap-4 md:grid-cols-2">
							{/* Cookies Técnicas / Necesarias */}
							<Card className="border-border bg-surface p-5">
								<Card.Header className="p-0 gap-2 mb-2 flex items-center">
									<ShieldCheck className="h-5 w-5 text-emerald-500" />
									<Card.Title className="text-sm font-bold text-foreground">Cookies Técnicas (Necesarias)</Card.Title>
								</Card.Header>
								<Card.Content className="p-0">
									<p className="text-xs text-muted leading-relaxed">
										Son imprescindibles para posibilitar el uso de la web. Permiten guardar tu preferencia sobre el modo visual (claro u oscuro) y almacenar la elección de consentimiento de cookies para evitar solicitudes reiterativas en cada visita.
									</p>
									<ul className="mt-3 space-y-1 text-[11px] text-muted font-mono">
										<li>
											- <code className="text-foreground">theme</code>: Guarda la preferencia de tema (claro/oscuro).
										</li>
										<li>
											- <code className="text-foreground">cookie-consent</code>: Almacena la elección de consentimiento analítico.
										</li>
									</ul>
								</Card.Content>
							</Card>

							{/* Cookies Analíticas */}
							<Card className="border-border bg-surface p-5">
								<Card.Header className="p-0 gap-2 mb-2 flex items-center">
									<Settings className="h-5 w-5 text-primary" />
									<Card.Title className="text-sm font-bold text-foreground">Cookies Analíticas (Terceros)</Card.Title>
								</Card.Header>
								<Card.Content className="p-0">
									<p className="text-xs text-muted leading-relaxed">
										Nos ayudan a comprender de manera estadística el comportamiento de los usuarios en la web. Utilizamos **Microsoft Clarity** para registrar la navegación anónima, clics y mapas de calor con el fin de corregir errores de usabilidad del sitio.
									</p>
									<ul className="mt-3 space-y-1 text-[11px] text-muted font-mono">
										<li>
											- Cookies de Microsoft Clarity:{" "}
											<code className="text-foreground">_clck</code>,{" "}
											<code className="text-foreground">_clsk</code>,{" "}
											<code className="text-foreground">CLARITY</code>.
										</li>
										<li>- Duración máxima del almacenamiento: 13 meses.</li>
									</ul>
								</Card.Content>
							</Card>
						</div>
					</section>

					{/* Microsoft Clarity Details */}
					<section className="space-y-4">
						<h2 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								3
							</span>
							Microsoft Clarity Analytics
						</h2>
						<p className="text-sm text-muted leading-relaxed">
							Colaboramos con Microsoft Clarity para monitorizar de forma anónima cómo interactúan los usuarios con nuestro portal mediante grabaciones de pantalla y mapas de calor. Toda la información es encriptada y su única finalidad es mejorar el diseño y corregir problemas de visualización técnica de la web. Para obtener detalles adicionales sobre la gestión de privacidad de Microsoft, puedes consultar la{" "}
							<a
								href="https://privacy.microsoft.com/es-es/privacystatement"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline font-semibold"
							>
								Declaración de Privacidad de Microsoft
							</a>
							.
						</p>
					</section>

					{/* Configuración del usuario y reset */}
					<section className="space-y-4">
						<h2 className="text-xl font-bold text-foreground flex items-center gap-2">
							<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs text-primary font-bold">
								4
							</span>
							Gestionar y Cambiar Preferencias
						</h2>
						<p className="text-sm text-muted leading-relaxed">
							Tienes la facultad de revocar tu consentimiento sobre el tratamiento de cookies analíticas en cualquier momento. Al pulsar el botón inferior se borrarán tus preferencias locales y se forzará la recarga de la página para que puedas elegir de nuevo:
						</p>

						<div className="flex flex-col items-start gap-3">
							<Button
								onPress={handleResetConsent}
								isDisabled={resetStatus}
								className="gap-2 font-semibold text-white"
								style={{
									backgroundColor: "var(--accent)",
									color: "var(--accent-foreground)"
								}}
							>
								<RefreshCw
									className={`h-4 w-4 ${resetStatus ? "animate-spin" : ""}`}
								/>
								{resetStatus
									? "Restableciendo preferencias..."
									: "Restablecer preferencias de cookies"}
							</Button>
							<p className="text-xs text-muted">
								Adicionalmente, puedes restringir, bloquear o borrar las cookies del sitio web configurando la seguridad de tu navegador web de preferencia (Chrome, Edge, Firefox, Safari, etc.) o limpiando el historial de navegación de forma definitiva.
							</p>
						</div>
					</section>
				</div>

				<div className="mt-12 border-t border-border pt-8 text-center">
					<p className="text-xs text-muted mb-4">
						¿Quieres saber cómo tratamos tus datos de contacto y tus derechos de privacidad?
					</p>
					<Link to="/privacidad">
						<Button variant="outline">
							Ver Política de Privacidad
						</Button>
					</Link>
				</div>
			</div>
		</main>
	);
}
