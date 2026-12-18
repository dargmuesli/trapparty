import postgres from 'postgres'
import { createError, useRuntimeConfig } from 'nuxt/server'

let sql: postgres.Sql | undefined

/** The connection as the server's own role, which alone reads the Trap Twin tables. */
export const useDatabase = () => {
  if (sql) return sql

  const { databaseUrl } = useRuntimeConfig().trapparty
  if (!databaseUrl)
    throw createError({ status: 500, statusText: 'Database not configured' })

  sql = postgres(databaseUrl, { max: 5 })
  return sql
}
