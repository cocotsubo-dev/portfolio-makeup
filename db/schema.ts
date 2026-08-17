import { pgTable, serial, text, timestamp, date } from "drizzle-orm/pg-core";

export const appointments = pgTable("appointments", {
  id: serial().primaryKey(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone").notNull(),
  service: text().notNull(),
  appointmentDate: date("appointment_date").notNull(),
  timeSlot: text("time_slot").notNull(),
  location: text().notNull().default("A domicile / sur devis"),
  message: text().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});
