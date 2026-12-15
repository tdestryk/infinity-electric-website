import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

type Database = NodePgDatabase<typeof schema>

const globalForDatabase = globalThis as typeof globalThis & {
  contactPool?: Pool
  contactDatabase?: Database
}

export function getDatabase() {
  if (globalForDatabase.contactDatabase) {
    return globalForDatabase.contactDatabase
  }

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error('DATABASE_URL is required to receive contact submissions.')
  }

  const pool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 20_000,
    connectionTimeoutMillis: 5_000,
  })
  const database = drizzle(pool, { schema })

  globalForDatabase.contactPool = pool
  globalForDatabase.contactDatabase = database

  return database
}
