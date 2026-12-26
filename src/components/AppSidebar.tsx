import { Button } from "@heroui/react";
import { Sidebar, useSidebar } from "@heroui-pro/react/sidebar";
import { Link, useRouterState } from "@tanstack/react-router";
import {
	CodeXml,
	Home,
	Mail,
	FolderGit2,
	Cpu,
	Sparkles,
	User,
	FileText,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { LanguageSwitch } from "./LanguageSwitch";
import { Wordmark } from "./Wordmark";
import { cleanPath, localePath, useLocale, useT } from "#/i18n";

// ── Active state hook ────────────────────────────────────────────────────────
function useActive() {
	const routerState = useRouterState();
	const p = cleanPath(routerState.location.pathname);
	const hash = routerState.location.hash;
	return (to: string, exact?: boolean, searchHash?: string) => {
		if (searchHash) {
			return p === to && hash === searchHash;
		}
		return exact ? p === to : p.startsWith(to);
	};
}

// ── Shared inner content (re-used in desktop Sidebar + mobile Sheet) ─────────
export function SidebarInner() {
	const t = useT().nav;
	const locale = useLocale();
	const home = localePath(locale, "/");
	const isActive = useActive();
	const hash = useRouterState({ select: (state) => state.location.hash });
	const { isOpen } = useSidebar();

	return (
		<>
			{/* ── Logo ─────────────────────────────────────────────────── */}
			<Sidebar.Header>
				<div className="flex w-full items-center justify-center py-4">
					<Link
						to={home as "/"}
						className="group flex w-full items-center justify-center no-underline outline-none"
					>
						<Wordmark compact={!isOpen} />
					</Link>
				</div>
			</Sidebar.Header>

			{/* ── Nav ──────────────────────────────────────────────────── */}
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.Menu aria-label={t.label}>
						{/* Inicio */}
						<Sidebar.MenuItem
							id="inicio"
							textValue={t.home}
							href={home}
							isCurrent={isActive(home, true) && !hash}
							tooltip={t.home}
						>
							<Sidebar.MenuIcon>
								<Home className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.home}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Proyectos */}
						<Sidebar.MenuItem
							id="proyectos"
							textValue={t.projects}
							href={`${home}#proyectos`}
							isCurrent={isActive(home, false, "proyectos")}
							tooltip={t.projects}
						>
							<Sidebar.MenuIcon>
								<FolderGit2 className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.projects}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Servicios */}
						<Sidebar.MenuItem
							id="servicios"
							textValue={t.services}
							href={`${home}#servicios`}
							isCurrent={isActive(home, false, "servicios")}
							tooltip={t.services}
						>
							<Sidebar.MenuIcon>
								<Sparkles className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.services}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Sobre mí */}
						<Sidebar.MenuItem
							id="sobre-mi"
							textValue={t.about}
							href={`${home}#sobre-mi`}
							isCurrent={isActive(home, false, "sobre-mi")}
							tooltip={t.about}
						>
							<Sidebar.MenuIcon>
								<User className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.about}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Tecnologías */}
						<Sidebar.MenuItem
							id="tecnologias"
							textValue={t.technologies}
							href={`${home}#tecnologias`}
							isCurrent={isActive(home, false, "tecnologias")}
							tooltip={t.technologies}
						>
							<Sidebar.MenuIcon>
								<Cpu className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.technologies}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Contacto */}
						<Sidebar.MenuItem
							id="contacto"
							textValue={t.contact}
							href={`${home}#contacto`}
							isCurrent={isActive(home, false, "contacto")}
							tooltip={t.contact}
						>
							<Sidebar.MenuIcon>
								<Mail className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.contact}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Recursos */}
						<Sidebar.MenuItem
							id="recursos"
							textValue={t.resources}
							href="https://freesets.dev/"
							target="_blank"
							rel="noopener noreferrer"
							tooltip={t.resources}
						>
							<Sidebar.MenuIcon>
								<CodeXml className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>{t.resources}</Sidebar.MenuLabel>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.Group>
			</Sidebar.Content>

			{/* ── Footer: ThemeToggle + Socials ────────────────────────── */}
			<Sidebar.Footer>
				<Sidebar.Menu aria-label={t.actions}>
					<Sidebar.MenuItem id="footer-actions" textValue={t.actions}>
						<div className="flex flex-col gap-3.5 w-full">
							<div className="flex items-center gap-2">
								<LanguageSwitch />
								<ThemeToggle />
							</div>
							<div className="flex items-center gap-2">
								<a
									href="/CV-JuanPS.pdf"
									download="CV-JuanPS.pdf"
									className="flex-1"
								>
									<Button
										size="sm"
										fullWidth
										variant="outline"
										className="gap-1.5 font-medium border-border hover:bg-surface-secondary/40"
									>
										<FileText className="size-4" />
										{t.cv}
									</Button>
								</a>
							</div>
							<a
								href={`${home}#contacto`}
								className="w-full no-underline"
							>
								<Button
									size="sm"
									fullWidth
									className="gap-1.5 font-semibold text-white"
									style={{
										backgroundColor: "var(--accent)",
										color: "var(--accent-foreground)"
									}}
								>
									<Mail className="size-3.5" />
									{t.write}
								</Button>
							</a>
						</div>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Footer>
		</>
	);
}

// ── Desktop sidebar ───────────────────────────────────────────────────────────
export default function AppSidebar() {
	return (
		<Sidebar>
			<SidebarInner />
			<Sidebar.Rail />
		</Sidebar>
	);
}
