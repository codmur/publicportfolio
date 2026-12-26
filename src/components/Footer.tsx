import { Link } from "@tanstack/react-router";
import { Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { localePath, useLocale, useT } from "#/i18n";

export default function Footer() {
	const { footer: t, nav } = useT();
	const locale = useLocale();
	const path = (to: string) => localePath(locale, to);
	const footerLinks = [
		{ to: "/#proyectos", label: nav.projects },
		{ to: "/#servicios", label: nav.services },
		{ to: "/about", label: nav.about },
		{ to: "/#tecnologias", label: nav.technologies },
		{ to: "/#contacto", label: nav.contact },
	];
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-border/40 bg-background px-4 pb-10 pt-12">
			<div className="mx-auto max-w-6xl">
				<div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{/* Brand */}
					<div>
						<Link
							to={path("/") as "/"}
							className="group mb-4 flex items-center gap-2.5 no-underline"
						>
							<Wordmark />
						</Link>
						<p className="max-w-xs text-sm leading-relaxed text-muted">
							{t.text}
						</p>
					</div>

					{/* Nav */}
					<div>
						<p className="mb-3 text-sm font-semibold text-foreground">
							{t.here}
						</p>
						<ul className="flex flex-col gap-2">
							{footerLinks.map(({ to, label }) => (
								<li key={to + label}>
									<a
										href={path(to)}
										className="text-sm text-muted no-underline transition-colors duration-150 hover:text-foreground"
									>
										{label}
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Contact & Socials */}
					<div>
						<p className="mb-3 text-sm font-semibold text-foreground">
							{t.contact}
						</p>
						<div className="flex flex-col gap-3">
							<a
								href="mailto:juan.penalver@outlook.com"
								className="flex items-center gap-2 text-sm text-muted no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Mail className="h-4 w-4 text-brand" />
								juan.penalver@outlook.com
							</a>
							<a
								href="https://github.com/codmur"
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 text-sm text-muted no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Github className="h-4 w-4 text-brand" />
								GitHub
								<ExternalLink className="h-3 w-3 opacity-50" />
							</a>
							<a
								href="https://www.linkedin.com/in/juanpenalversanchez"
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 text-sm text-muted no-underline transition-colors duration-150 hover:text-foreground"
							>
								<Linkedin className="h-4 w-4 text-brand" />
								LinkedIn
								<ExternalLink className="h-3 w-3 opacity-50" />
							</a>
						</div>
					</div>
				</div>

				{/* Bottom bar */}
				<div className="flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-6 text-sm text-muted sm:flex-row">
					<p>© {year} Juan Peñalver. {t.rights}</p>
					<div className="flex flex-wrap gap-x-6 gap-y-2">
						<Link
							to={path("/privacidad") as "/privacidad"}
							className="no-underline hover:text-foreground transition-colors"
						>
							{t.privacy}
						</Link>
						<Link
							to={path("/cookies") as "/cookies"}
							className="no-underline hover:text-foreground transition-colors"
						>
							{t.cookies}
						</Link>
						<a
							href={path("/#contacto")}
							className="no-underline hover:text-foreground transition-colors"
						>
							{t.contact}
						</a>
					</div>
					<p>{t.made}</p>
				</div>
			</div>
		</footer>
	);
}
