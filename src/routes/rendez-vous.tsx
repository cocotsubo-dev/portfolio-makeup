import { useEffect, useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import {
  TIME_SLOTS,
  createAppointment,
  getBookedSlots,
} from '@/server/appointments.functions'

export const Route = createFileRoute('/rendez-vous')({
  component: RendezVous,
})

const SERVICES = [
  'Maquillage soirée / événement',
  'Maquillage jour, naturel',
  'Maquillage shooting photo / vidéo',
  'Essai maquillage mariée',
  'Maquillage mariée jour J',
  'Coaching make-up individuel',
  'Conseil skincare & routine',
  'Autre demande',
]

function todayISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function formatSlotLabel(slot: string) {
  const hour = Number(slot.split(':')[0])
  return hour < 12 ? `${slot} — matin` : hour < 17 ? `${slot} — après-midi` : `${slot} — soir`
}

function RendezVous() {
  const minDate = useMemo(() => todayISO(), [])
  const getBookedSlotsFn = useServerFn(getBookedSlots)
  const createAppointmentFn = useServerFn(createAppointment)

  const [form, setForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    service: SERVICES[0],
    appointmentDate: minDate,
    timeSlot: '',
    location: '',
    message: '',
  })
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoadingSlots(true)
    getBookedSlotsFn({ data: { date: form.appointmentDate } })
      .then((slots) => {
        if (!cancelled) setBookedSlots(slots)
      })
      .catch(() => {
        if (!cancelled) setBookedSlots([])
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false)
      })
    return () => {
      cancelled = true
    }
  }, [form.appointmentDate, getBookedSlotsFn])

  const handleChange = (
    field: keyof typeof form,
  ) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.timeSlot) {
      setStatus('error')
      setErrorMessage('Merci de choisir un créneau horaire.')
      return
    }
    setStatus('submitting')
    setErrorMessage('')
    try {
      await createAppointmentFn({
        data: {
          ...form,
          location: form.location || 'À domicile / sur devis',
        },
      })
      setStatus('success')
      setBookedSlots((prev) => [...prev, form.timeSlot])
      setForm((prev) => ({ ...prev, timeSlot: '', message: '' }))
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Une erreur est survenue, merci de réessayer.',
      )
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Agenda
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">
          Prendre rendez-vous
        </h1>
        <p className="leading-relaxed text-muted-foreground">
          Choisissez une date et un créneau disponible. Freelance et mobile,
          je me déplace à l'extérieur — précisez simplement le lieu souhaité
          (domicile, institut, salle de réception...).
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nom complet">
              <input
                required
                value={form.clientName}
                onChange={handleChange('clientName')}
                className="input"
                placeholder="Camille Vidal"
              />
            </Field>
            <Field label="Téléphone">
              <input
                required
                value={form.clientPhone}
                onChange={handleChange('clientPhone')}
                className="input"
                placeholder="06 00 00 00 00"
              />
            </Field>
          </div>

          <Field label="E-mail">
            <input
              required
              type="email"
              value={form.clientEmail}
              onChange={handleChange('clientEmail')}
              className="input"
              placeholder="vous@exemple.fr"
            />
          </Field>

          <Field label="Prestation souhaitée">
            <select
              value={form.service}
              onChange={handleChange('service')}
              className="input"
            >
              {SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Lieu du rendez-vous">
            <input
              value={form.location}
              onChange={handleChange('location')}
              className="input"
              placeholder="Domicile, institut, salle de réception..."
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Date souhaitée">
              <input
                required
                type="date"
                min={minDate}
                value={form.appointmentDate}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, appointmentDate: e.target.value, timeSlot: '' }))
                }
                className="input"
              />
            </Field>
            <Field label="Créneau">
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const taken = bookedSlots.includes(slot)
                  const selected = form.timeSlot === slot
                  return (
                    <button
                      type="button"
                      key={slot}
                      disabled={taken || loadingSlots}
                      title={formatSlotLabel(slot)}
                      onClick={() => setForm((prev) => ({ ...prev, timeSlot: slot }))}
                      className={`rounded-lg border px-2 py-2 text-xs transition-colors ${
                        taken
                          ? 'cursor-not-allowed border-border/50 text-muted-foreground/40 line-through'
                          : selected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border text-foreground hover:border-accent'
                      }`}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
            </Field>
          </div>

          <Field label="Message (optionnel)">
            <textarea
              value={form.message}
              onChange={handleChange('message')}
              className="input min-h-24 resize-none"
              placeholder="Type d'événement, envie particulière..."
            />
          </Field>

          {status === 'error' && (
            <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </p>
          )}
          {status === 'success' && (
            <p className="rounded-lg bg-accent/15 px-4 py-3 text-sm text-foreground">
              Votre demande de rendez-vous a bien été enregistrée. Vous serez
              recontacté(e) pour confirmation.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full rounded-full bg-primary px-6 py-3.5 text-sm uppercase tracking-[0.15em] text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === 'submitting' ? 'Envoi en cours…' : 'Confirmer la demande'}
          </button>
        </form>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-secondary/40 p-6">
            <h2 className="font-display text-xl">Bon à savoir</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>— Créneaux disponibles du lundi au samedi, 9h–19h.</li>
              <li>— Confirmation par téléphone ou e-mail sous 24 à 48h.</li>
              <li>— Déplacement possible à domicile ou en extérieur, sur devis selon la distance.</li>
              <li>— Un acompte peut être demandé pour les prestations de mariage.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl">Contact direct</h2>
            <div className="mt-4 space-y-2 text-sm">
              <a href="tel:0662336279" className="block text-foreground/90 hover:text-accent">
                06 62 33 62 79
              </a>
              <a href="mailto:ju.hue@outlook.fr" className="block text-foreground/90 hover:text-accent">
                ju.hue@outlook.fr
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}
