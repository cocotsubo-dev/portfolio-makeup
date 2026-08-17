CREATE TABLE "appointments" (
	"id" serial PRIMARY KEY,
	"client_name" text NOT NULL,
	"client_email" text NOT NULL,
	"client_phone" text NOT NULL,
	"service" text NOT NULL,
	"appointment_date" date NOT NULL,
	"time_slot" text NOT NULL,
	"location" text DEFAULT 'A domicile / sur devis' NOT NULL,
	"message" text DEFAULT '',
	"created_at" timestamp DEFAULT now()
);
