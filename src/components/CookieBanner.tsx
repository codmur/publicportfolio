import { Button } from "@heroui/react";
import { Info, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

const CLARITY_ID = "o6p6j3x9k5"; // ID de proyecto Clarity (se puede sustituir por el ID real de producción)

const loadClarity = () => {
	if (typeof window === "undefined") return;

	// Verificar si ya está cargado para no duplicar el script
	if (document.getElementById("clarity-script")) return;

	const script = document.createElement("script");
	script.id = "clarity-script";
	script.type = "text/javascript";
	script.async = true;
	script.innerHTML = `
      (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window,document,"clarity","script","${CLARITY_ID}");
    `;
	document.head.appendChild(script);
};

export default function CookieBanner() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		// Verificar si el usuario ya dio su consentimiento
		const consent = localStorage.getItem("cookie-consent");
		if (!consent) {
			// Mostrar el banner si no hay preferencia guardada
			setIsVisible(true);
		} else if (consent === "accepted") {
			// Si fue aceptado anteriormente, cargar Clarity automáticamente
			loadClarity();
		}
	}, []);

	const handleAccept = () => {
		localStorage.setItem("cookie-consent", "accepted");
		loadClarity();
		setIsVisible(false);
	};

	const handleReject = () => {
		localStorage.setItem("cookie-consent", "rejected");
		setIsVisible(false);
	};

	if (!isVisible) return null;

	return (
		<div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl animate-[slideUp_0.4s_ease-out] md:bottom-6">
			<div
				className="rounded-2xl border border-[oklch(62%_0.18_295/0.2)] bg-background/85 p-5 shadow-[0_20px_50px_oklch(20%_0.015_295/0.15)] backdrop-blur-lg md:p-6"
				style={{
					boxShadow:
						"0 20px 40px -10px oklch(62% 0.18 295 / 0.12), 0 0 0 1px oklch(62% 0.18 295 / 0.15)",
				}}
			>
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
					<div className="flex items-start gap-4">
						<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[oklch(62%_0.18_295/0.1)] text-[oklch(62%_0.18_295)]">
							<ShieldCheck className="h-5 w-5" />
						</div>
						<div>
							<h4 className="text-sm font-bold text-foreground md:text-base flex items-center gap-1.5">
								Control de Cookies y Privacidad
							</h4>
							<p className="mt-1 text-xs leading-relaxed text-muted md:text-sm">
								Utilizamos <strong>Microsoft Clarity</strong> y herramientas de
								analítica interna para comprender cómo interactúas con nuestra
								web y mejorar tu experiencia. Al aceptar, permites que
								recopilemos datos anónimos sobre tu navegación. Puedes elegir
								rechazar las cookies de analítica y continuar con la navegación
								básica sin pérdidas de funcionalidad.
							</p>
						</div>
					</div>

					<div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end md:shrink-0">
						<Button
							variant="outline"
							size="sm"
							onPress={handleReject}
							className="font-medium text-xs md:text-sm"
						>
							Rechazar analíticas
						</Button>
						<Button
							size="sm"
							onPress={handleAccept}
							className="font-semibold text-xs md:text-sm"
							style={{
								background: "oklch(62% 0.18 295)",
								color: "white",
							}}
						>
							Aceptar todo
						</Button>
					</div>
				</div>

				{/* Enlace a políticas o info adicional */}
				<div className="mt-3 flex items-center gap-1 border-t border-[oklch(62%_0.18_295/0.1)] pt-2.5 text-[10px] text-muted md:text-xs">
					<Info className="h-3.5 w-3.5 text-[oklch(62%_0.18_295)]" />
					<span>
						Cumplimos con el RGPD. Puedes cambiar de opinión borrando las
						cookies de tu navegador en cualquier momento.
					</span>
				</div>
			</div>
		</div>
	);
}
