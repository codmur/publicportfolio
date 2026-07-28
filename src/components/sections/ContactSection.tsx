import { useState } from 'react'
import { Card, Form, TextField, Label, Input, TextArea, FieldError, Button } from '@heroui/react'
import { CheckCircle2, Send, Phone, Mail, Linkedin } from 'lucide-react'

export function ContactSection() {
  const [contactSuccess, setContactSuccess] = useState(false)

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const message = formData.get('message') as string

    if (!name || !email || !message) {
      alert('Por favor, rellena los campos obligatorios.')
      return
    }
    setContactSuccess(true)
    e.currentTarget.reset()
    setTimeout(() => setContactSuccess(false), 5000)
  }

  return (
    <section id="contacto" className="px-4 pb-20 pt-6 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <Card className="overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/[0.04] to-indigo-500/[0.04]" data-aos="zoom-in">
          <Card.Content className="px-6 py-12 sm:px-12">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              ¿Trabajamos juntos en tu próximo proyecto?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
              Si buscas un desarrollador web con experiencia en integraciones y automatizaciones de flujos empresariales, puedes contactarme directamente.
            </p>

            <div className="mt-8 mb-4 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-medium text-muted">
              <a href="tel:+34607162915" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                607 162 915
              </a>
              <a href="mailto:juan.penalver@outlook.com" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                juan.penalver@outlook.com
              </a>
              <a href="https://www.linkedin.com/in/juanpenalversanchez" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors no-underline">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Linkedin className="h-4 w-4 text-primary" />
                </div>
                LinkedIn
              </a>
            </div>

            {/* FORMULARIO OCULTO TEMPORALMENTE 
            {contactSuccess ? (
              <div className="mt-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-bold flex items-center justify-center gap-2 animate-[slideUp_0.3s_ease-out]">
                <CheckCircle2 className="h-5 w-5" />
                ¡Mensaje enviado con éxito! Te responderé lo antes posible.
              </div>
            ) : (
              <Form onSubmit={handleContactSubmit} className="mt-10 space-y-6 text-left w-full max-w-2xl mx-auto">
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField
                    isRequired
                    name="name"
                    validate={(value) => {
                      if (!value || value.trim() === '') {
                        return 'El nombre es obligatorio'
                      }
                      return null
                    }}
                  >
                    <Label className="block text-sm font-semibold text-foreground mb-1.5">Nombre</Label>
                    <Input
                      placeholder="Tu nombre..."
                      variant='secondary'
                    />
                    <FieldError className="text-xs text-danger mt-1 font-semibold" />
                  </TextField>
                  <TextField
                    isRequired
                    name="email"
                    type="email"
                    validate={(value) => {
                      if (!value || value.trim() === '') {
                        return 'El email es obligatorio'
                      }
                      if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                        return 'Introduce una dirección de email válida'
                      }
                      return null
                    }}
                  >
                    <Label className="block text-sm font-semibold text-foreground mb-1.5">Email</Label>
                    <Input
                      placeholder="tu@correo.com..."
                      variant='secondary'
                    />
                    <FieldError className="text-xs text-danger mt-1 font-semibold" />
                  </TextField>
                </div>
                <TextField name="subject">
                  <Label className="block text-sm font-semibold text-foreground mb-1.5">Asunto</Label>
                  <Input
                    placeholder="Propuesta de proyecto, contratación..."
                    variant='secondary'
                  />
                </TextField>
                <TextField
                  isRequired
                  name="message"
                  validate={(value) => {
                    if (!value || value.trim() === '') {
                      return 'El mensaje es obligatorio'
                    }
                    if (value.length < 10) {
                      return 'El mensaje debe tener al menos 10 caracteres'
                    }
                    return null
                  }}
                >
                  <Label className="block text-sm font-semibold text-foreground mb-1.5">Mensaje</Label>
                  <TextArea
                    placeholder="Escribe aquí los detalles del proyecto..."
                    rows={5}
                    variant='secondary'
                  />
                  <FieldError className="text-xs text-danger mt-1 font-semibold" />
                </TextField>
                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  className="gap-2 font-bold transition-all hover:scale-[1.01]"
                  style={{
                    backgroundColor: 'oklch(78.00% 0.1600 225.00)',
                    color: 'oklch(15% 0.0300 225.00)'
                  }}
                >
                  Enviar Mensaje
                  <Send className="h-4 w-4" />
                </Button>
              </Form>
            )}
            */}
          </Card.Content>
        </Card>
      </div>
    </section>
  )
}
