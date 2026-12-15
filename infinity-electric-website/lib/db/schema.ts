import { sql } from 'drizzle-orm'
import {
  boolean,
  check,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

export const contactSubmissions = pgTable(
  'contact_submissions',
  {
    id: uuid('id').primaryKey(),
    name: varchar('name', { length: 120 }).notNull(),
    phone: varchar('phone', { length: 40 }).notNull(),
    email: varchar('email', { length: 320 }).notNull(),
    message: varchar('message', { length: 5000 }).notNull(),
    smsConsent: boolean('sms_consent').notNull().default(false),
    smsConsentTextVersion: varchar('sms_consent_text_version', { length: 40 }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    check(
      'contact_submissions_name_length',
      sql`char_length(${table.name}) BETWEEN 1 AND 120`,
    ),
    check(
      'contact_submissions_phone_length',
      sql`char_length(${table.phone}) BETWEEN 7 AND 40`,
    ),
    check(
      'contact_submissions_email_length',
      sql`char_length(${table.email}) BETWEEN 3 AND 320`,
    ),
    check(
      'contact_submissions_message_length',
      sql`char_length(${table.message}) BETWEEN 1 AND 5000`,
    ),
    check(
      'contact_submissions_sms_consent_version',
      sql`${table.smsConsent} = false OR ${table.smsConsentTextVersion} IS NOT NULL`,
    ),
  ],
)
