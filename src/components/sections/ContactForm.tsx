import { useState } from 'react'
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from '@heroui/react'
import { CheckCircle2, Send } from 'lucide-react'

/**
 * Formulario de contacto.
 *
 * ⚠️ Está desactivado en ContactSection (`SHOW_CONTACT_FORM = false`) porque
 * `onSubmit` NO envía nada todavía: sólo muestra el mensaje de éxito. Antes de
 * activarlo hay que conectar un destino real (server function + proveedor de
 * email, Formspree, Resend…). Ver MEJORAS.md.
 *
 * Se mantiene como componente compilable en vez de un bloque comentado para
 * que el typecheck y el linter lo cubran y no se pudra en silencio.
 */
export function ContactForm() {
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    // TODO: enviar los datos a un endpoint real antes de marcar éxito.
    setIsSent(true)
    form.reset()
    setTimeout(() => setIsSent(false), 5000)
  }

  if (isSent) {
    return (
      <div
        role="status"
        className="mt-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-bold flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="h-5 w-5" />
        ¡Mensaje enviado con éxito! Te responderé lo antes posible.
      </div>
    )
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="mt-10 space-y-6 text-left w-full max-w-2xl mx-auto"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          isRequired
          name="name"
          validate={(value) =>
            value?.trim() ? null : 'El nombre es obligatorio'
          }
        >
          <Label className="block text-sm font-semibold text-foreground mb-1.5">
            Nombre
          </Label>
          <Input placeholder="Tu nombre..." variant="secondary" />
          <FieldError className="text-xs text-danger mt-1 font-semibold" />
        </TextField>

        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (!value?.trim()) return 'El email es obligatorio'
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return 'Introduce una dirección de email válida'
            }
            return null
          }}
        >
          <Label className="block text-sm font-semibold text-foreground mb-1.5">
            Email
          </Label>
          <Input placeholder="tu@correo.com..." variant="secondary" />
          <FieldError className="text-xs text-danger mt-1 font-semibold" />
        </TextField>
      </div>

      <TextField name="subject">
        <Label className="block text-sm font-semibold text-foreground mb-1.5">
          Asunto
        </Label>
        <Input
          placeholder="Propuesta de proyecto, contratación..."
          variant="secondary"
        />
      </TextField>

      <TextField
        isRequired
        name="message"
        validate={(value) => {
          if (!value?.trim()) return 'El mensaje es obligatorio'
          if (value.length < 10) {
            return 'El mensaje debe tener al menos 10 caracteres'
          }
          return null
        }}
      >
        <Label className="block text-sm font-semibold text-foreground mb-1.5">
          Mensaje
        </Label>
        <TextArea
          placeholder="Escribe aquí los detalles del proyecto..."
          rows={5}
          variant="secondary"
        />
        <FieldError className="text-xs text-danger mt-1 font-semibold" />
      </TextField>

      <Button
        type="submit"
        size="lg"
        fullWidth
        variant="primary"
        className="gap-2 font-bold transition-all hover:scale-[1.01]"
      >
        Enviar Mensaje
        <Send className="h-4 w-4" />
      </Button>
    </Form>
  )
}
