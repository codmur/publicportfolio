import { Link } from "@tanstack/react-router";
import { Mail, Github, Linkedin, ExternalLink } from "lucide-react";

const footerLinks = [
	{ to: "/", label: "Inicio" },
	{ to: "/#tecnologias", label: "Tecnologías" },
	{ to: "/#proyectos", label: "Proyectos" },
	{ to: "/about", label: "Sobre mí" },
	{ to: "/#contacto", label: "Contacto" },
];

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-border/40 bg-background px-4 pb-10 pt-12">
			<div className="mx-auto max-w-6xl">
				<div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{/* Brand */}
					<div>
						<Link
							to="/"
							className="group mb-4 flex items-center gap-2.5 no-underline"
						>
							<img
								src="/logojuan.png"
								alt="Juan Peñalver Logo"
								className="h-12 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0"
							/>
						</Link>
						<p className="max-w-xs text-sm leading-relaxed text-foreground/60">
							Juan Peñalver — Desarrollador Web y DevOps especializado en integraciones empresariales, React, Node.js y automatizaciones de flujos de trabajo.
						</p>
					</div>

					{/* Nav */}
					<div>
						<p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[oklch(78.00%_0.1600_225.00)]">
							Mapa del Sitio
						</p>
						<ul className="flex flex-col gap-2">
							{footerLinks.map(({ to, label }) => (
								<li key={to + label}>
									<a
										href={to}
										className="text-sm text-foreground/60 no-underline transition-colors duration-150 hover:text-foreground"
									>
										{label}
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Contact & Socials */}
					<div>
						<p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[oklch(78.00%_0.1600_225.00)]">
							Contacto y Canales
						</p>
						<div className="flex flex-col gap-3">
							<a
								href="mailto:juan.penalver@outlook.com"
								className="flex items-center gap-2 text-sm text-foreground/60 no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Mail className="h-4 w-4 text-[oklch(78.00%_0.1600_225.00)]" />
								juan.penalver@outlook.com
							</a>
							<a
								href="https://github.com/codmur"
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 text-sm text-foreground/60 no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Github className="h-4 w-4 text-[oklch(78.00%_0.1600_225.00)]" />
								GitHub Profile
								<ExternalLink className="h-3 w-3 opacity-50" />
							</a>
							<a
								href="https://www.linkedin.com/in/juanpenalversanchez"
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 text-sm text-foreground/60 no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Linkedin className="h-4 w-4 text-[oklch(78.00%_0.1600_225.00)]" />
								LinkedIn Profile
								<ExternalLink className="h-3 w-3 opacity-50" />
							</a>
						</div>
					</div>
				</div>

				{/* Bottom bar */}
				<div className="flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-6 text-xs text-foreground/40 sm:flex-row">
					<p>© {year} Juan Peñalver. Todos los derechos reservados.</p>
					<div className="flex flex-wrap gap-x-6 gap-y-2">
						<Link
							to="/privacidad"
							className="no-underline hover:text-foreground transition-colors"
						>
							Política de Privacidad
						</Link>
						<Link
							to="/cookies"
							className="no-underline hover:text-foreground transition-colors"
						>
							Política de Cookies
						</Link>
						<a
							href="/#contacto"
							className="no-underline hover:text-foreground transition-colors"
						>
							Contacto
						</a>
					</div>
					<p>Diseñado en React + TypeScript + Tailwind v4</p>
				</div>
			</div>
		</footer>
	);
}
