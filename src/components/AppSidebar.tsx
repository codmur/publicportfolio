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
import { Wordmark } from "./Wordmark";

// ── Active state hook ────────────────────────────────────────────────────────
function useActive() {
	const routerState = useRouterState();
	const p = routerState.location.pathname;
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
	const isActive = useActive();
	const hash = useRouterState({ select: (state) => state.location.hash });
	const { isOpen } = useSidebar();

	return (
		<>
			{/* ── Logo ─────────────────────────────────────────────────── */}
			<Sidebar.Header>
				<div className="flex w-full items-center justify-center py-4">
					<Link
						to="/"
						className="group flex w-full items-center justify-center no-underline outline-none"
					>
						<Wordmark compact={!isOpen} />
					</Link>
				</div>
			</Sidebar.Header>

			{/* ── Nav ──────────────────────────────────────────────────── */}
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.Menu aria-label="Navegación principal">
						{/* Inicio */}
						<Sidebar.MenuItem
							id="inicio"
							textValue="Inicio"
							href="/"
							isCurrent={isActive("/", true) && !hash}
							tooltip="Inicio"
						>
							<Sidebar.MenuIcon>
								<Home className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Inicio</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Proyectos */}
						<Sidebar.MenuItem
							id="proyectos"
							textValue="Proyectos"
							href="/#proyectos"
							isCurrent={isActive("/", false, "proyectos")}
							tooltip="Proyectos"
						>
							<Sidebar.MenuIcon>
								<FolderGit2 className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Proyectos</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Servicios */}
						<Sidebar.MenuItem
							id="servicios"
							textValue="Servicios"
							href="/#servicios"
							isCurrent={isActive("/", false, "servicios")}
							tooltip="Servicios"
						>
							<Sidebar.MenuIcon>
								<Sparkles className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Servicios</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Sobre mí */}
						<Sidebar.MenuItem
							id="sobre-mi"
							textValue="Sobre mí"
							href="/#sobre-mi"
							isCurrent={isActive("/", false, "sobre-mi")}
							tooltip="Sobre mí"
						>
							<Sidebar.MenuIcon>
								<User className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Sobre mí</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Tecnologías */}
						<Sidebar.MenuItem
							id="tecnologias"
							textValue="Tecnologías"
							href="/#tecnologias"
							isCurrent={isActive("/", false, "tecnologias")}
							tooltip="Tecnologías"
						>
							<Sidebar.MenuIcon>
								<Cpu className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Tecnologías</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Contacto */}
						<Sidebar.MenuItem
							id="contacto"
							textValue="Contacto"
							href="/#contacto"
							isCurrent={isActive("/", false, "contacto")}
							tooltip="Contacto"
						>
							<Sidebar.MenuIcon>
								<Mail className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Contacto</Sidebar.MenuLabel>
						</Sidebar.MenuItem>

						{/* Recursos */}
						<Sidebar.MenuItem
							id="recursos"
							textValue="Recursos"
							href="https://freesets.dev/"
							target="_blank"
							rel="noopener noreferrer"
							tooltip="Recursos"
						>
							<Sidebar.MenuIcon>
								<CodeXml className="size-4" />
							</Sidebar.MenuIcon>
							<Sidebar.MenuLabel>Recursos</Sidebar.MenuLabel>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.Group>
			</Sidebar.Content>

			{/* ── Footer: ThemeToggle + Socials ────────────────────────── */}
			<Sidebar.Footer>
				<Sidebar.Menu aria-label="Acciones del footer">
					<Sidebar.MenuItem id="footer-actions" textValue="Acciones">
						<div className="flex flex-col gap-3.5 w-full">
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
										Descargar CV
									</Button>
								</a>
								<ThemeToggle />
							</div>
							<a
								href="/#contacto"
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
									Escríbeme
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
