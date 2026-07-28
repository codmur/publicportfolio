import { Link } from '@tanstack/react-router'
import { Button } from '@heroui/react'
import { Sidebar } from '@heroui-pro/react/sidebar'
import { FileText, Menu } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

/**
 * TopBar — shown only on mobile (md:hidden).
 * Contains the logo on the left, and actions (GitHub link, theme toggle, menu) on the right.
 */
export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border/40 bg-background/80 px-4 py-3 backdrop-blur-md md:hidden">
      {/* Gradient accent strip */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

      {/* Logo (left) */}
      <Link to="/" className="flex items-center gap-2 no-underline shrink-0">
        <img
          src="/logojuan.png"
          alt="Juan Peñalver Logo"
          className="h-10 w-auto object-contain drop-shadow-md shrink-0"
        />
        {/* <span className="font-mono text-sm font-bold tracking-tight text-foreground">
          juan.dev
        </span> */}
      </Link>

      {/* Actions (right) */}
      <div className="flex items-center gap-2.5">
        <ThemeToggle />

        <a href="/CV-JuanPS.pdf" download="CV-JuanPS.pdf" className="no-underline">
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5 font-semibold border-border hover:bg-surface-secondary/40 shadow-sm"
          >
            <FileText className="h-3.5 w-3.5" />
            CV
          </Button>
        </a>

        <Sidebar.Trigger className="relative shrink-0 flex h-9 w-9 items-center justify-center rounded border border-border bg-background hover:bg-surface-secondary/40 transition-colors" >
          <Menu className="h-5 w-5 text-foreground" />
        </Sidebar.Trigger>
      </div>
    </header>
  )
}
