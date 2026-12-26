import { useState } from 'react'
import { Card, Button } from '@heroui/react'
import { Stepper } from '@heroui-pro/react'
import { Reveal } from '#/components/motion/Reveal'
import { Cpu, Laptop, Repeat, Server, CheckCircle2 } from 'lucide-react'

export function MethodologySection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="px-4 py-20 sm:px-8 bg-surface-secondary/20 border-t border-border/30">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Metodología de Trabajo</span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-2">
            Flujo y Calidad en Ingeniería
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base max-w-2xl mx-auto">
            Aplico principios de ingeniería de software para transformar requerimientos de negocio en soluciones técnicas robustas, mantenibles y escalables. Cada fase está pensada para minimizar riesgos y maximizar el valor entregado.
          </p>
        </Reveal>

        <div className="flex flex-col gap-8">
          {/* Horizontal Stepper */}
          <Reveal className="max-w-3xl mx-auto w-full">
            <Stepper
              orientation="horizontal"
              currentStep={activeStep}
              onStepChange={setActiveStep}
              className="w-full"
              size="md"
              style={{
                "--stepper-active-color": "oklch(78.00% 0.1600 225.00)",
                "--stepper-complete-color": "oklch(78.00% 0.1600 225.00)"
              } as React.CSSProperties}
            >
              <Stepper.Step>
                <Stepper.Indicator />
                <Stepper.Content>
                  <Stepper.Title className="text-xs sm:text-sm font-bold text-foreground">Planificación</Stepper.Title>
                </Stepper.Content>
                <Stepper.Separator />
              </Stepper.Step>

              <Stepper.Step>
                <Stepper.Indicator />
                <Stepper.Content>
                  <Stepper.Title className="text-xs sm:text-sm font-bold text-foreground">Desarrollo</Stepper.Title>
                </Stepper.Content>
                <Stepper.Separator />
              </Stepper.Step>

              <Stepper.Step>
                <Stepper.Indicator />
                <Stepper.Content>
                  <Stepper.Title className="text-xs sm:text-sm font-bold text-foreground">Automatización</Stepper.Title>
                </Stepper.Content>
                <Stepper.Separator />
              </Stepper.Step>

              <Stepper.Step>
                <Stepper.Indicator />
                <Stepper.Content>
                  <Stepper.Title className="text-xs sm:text-sm font-bold text-foreground">Despliegue</Stepper.Title>
                </Stepper.Content>
              </Stepper.Step>
            </Stepper>
          </Reveal>

          {/* Detail Card */}
          <Reveal className="max-w-4xl mx-auto w-full">
            <Card className="border border-border bg-surface p-6 sm:p-8 shadow-md">
              <Card.Content className="p-0">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
                  {activeStep === 0 && <Cpu className="h-7 w-7" />}
                  {activeStep === 1 && <Laptop className="h-7 w-7" />}
                  {activeStep === 2 && <Repeat className="h-7 w-7" />}
                  {activeStep === 3 && <Server className="h-7 w-7" />}
                </div>

                {activeStep === 0 && (
                  <div className="animate-fadeIn">
                    <h3 className="text-xl font-bold text-foreground mb-3">Diseño de Arquitectura y Requerimientos</h3>
                    <p className="text-sm text-muted leading-relaxed mb-6">
                      Antes de escribir código, es crucial entender el dominio del problema. Analizo las reglas de negocio, diseño la arquitectura de la solución y defino modelos de datos claros para garantizar integraciones fluidas con ERPs y sistemas legacy.
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-3">
                      {['Toma de requerimientos y arquitectura', 'Modelado de bases de datos y APIs', 'Planificación de sprints y gestión de riesgos'].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground font-medium bg-surface-secondary/50 p-3 rounded-lg border border-border/40">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="animate-fadeIn">
                    <h3 className="text-xl font-bold text-foreground mb-3">Código Limpio y APIs Seguras</h3>
                    <p className="text-sm text-muted leading-relaxed mb-6">
                      Desarrollo bajo los principios de Clean Code y SOLID, asegurando que el código sea testeable y fácil de mantener. En frontend, creo interfaces reactivas e intuitivas; en backend, construyo servicios resilientes con arquitecturas modulares.
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-3">
                      {['Patrones de diseño y principios SOLID', 'Tipado estricto para evitar bugs', 'Revisiones de código y refactorización'].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground font-medium bg-surface-secondary/50 p-3 rounded-lg border border-border/40">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="animate-fadeIn">
                    <h3 className="text-xl font-bold text-foreground mb-3">Automatización Integrada y Workflows</h3>
                    <p className="text-sm text-muted leading-relaxed mb-6">
                      La eficiencia de un sistema moderno recae en eliminar tareas manuales repetitivas. Orquesto flujos de trabajo complejos, garantizando que los datos fluyan correctamente entre el ERP, el CRM y las bases de datos de forma asíncrona.
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-3">
                      {['Diseño de flujos asíncronos en n8n', 'Sincronización con tolerancia a fallos', 'Monitorización de tareas programadas'].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground font-medium bg-surface-secondary/50 p-3 rounded-lg border border-border/40">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="animate-fadeIn">
                    <h3 className="text-xl font-bold text-foreground mb-3">Contenedores y Despliegue CI/CD</h3>
                    <p className="text-sm text-muted leading-relaxed mb-6">
                      El ciclo de vida del software culmina con entregas seguras y continuas. Implemento pipelines CI/CD para automatizar pruebas, construir artefactos y desplegar sin tiempo de inactividad (Zero-Downtime Deployment).
                    </p>
                    <ul className="grid gap-3 sm:grid-cols-3">
                      {['Entornos inmutables con Docker', 'Pipelines CI/CD (Azure DevOps, Jenkins)', 'Estrategias de despliegue seguras'].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-foreground font-medium bg-surface-secondary/50 p-3 rounded-lg border border-border/40">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Stepper Navigation Buttons */}
                <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border text-muted hover:text-foreground font-semibold"
                    isDisabled={activeStep === 0}
                    onPress={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  >
                    Anterior
                  </Button>
                  <span className="text-xs text-muted font-mono">
                    Paso {activeStep + 1} de 4
                  </span>
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground font-semibold"
                    isDisabled={activeStep === 3}
                    onPress={() => setActiveStep(prev => Math.min(3, prev + 1))}
                  >
                    Siguiente
                  </Button>
                </div>
              </Card.Content>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
