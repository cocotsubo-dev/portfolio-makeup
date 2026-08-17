import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { appointments } from '../../db/schema.js'

export const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
]

export const getBookedSlots = createServerFn({ method: 'GET' })
  .inputValidator((data: { date: string }) => data)
  .handler(async ({ data }) => {
    const rows = await db
      .select({ timeSlot: appointments.timeSlot })
      .from(appointments)
      .where(eq(appointments.appointmentDate, data.date))
    return rows.map((row) => row.timeSlot)
  })

const CreateAppointmentSchema = z.object({
  clientName: z.string().min(2, 'Merci d\'indiquer votre nom'),
  clientEmail: z.string().email('Adresse e-mail invalide'),
  clientPhone: z.string().min(6, 'Numéro de téléphone invalide'),
  service: z.string().min(1, 'Merci de choisir une prestation'),
  appointmentDate: z.string().min(1, 'Merci de choisir une date'),
  timeSlot: z.string().min(1, 'Merci de choisir un créneau'),
  location: z.string().default('À domicile / sur devis'),
  message: z.string().optional().default(''),
})

export const createAppointment = createServerFn({ method: 'POST' })
  .inputValidator(CreateAppointmentSchema)
  .handler(async ({ data }) => {
    const existing = await db
      .select()
      .from(appointments)
      .where(eq(appointments.appointmentDate, data.appointmentDate))

    if (existing.some((row) => row.timeSlot === data.timeSlot)) {
      throw new Error('Ce créneau vient d\'être réservé, merci d\'en choisir un autre.')
    }

    const [created] = await db.insert(appointments).values(data).returning()
    return created
  })
