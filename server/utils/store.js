import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, '..', 'data')
const filePath = path.join(dataDir, 'bookings.json')

async function ensureFile() {
  if (!existsSync(dataDir)) {
    await mkdir(dataDir, { recursive: true })
  }
  if (!existsSync(filePath)) {
    await writeFile(filePath, '[]', 'utf-8')
  }
}

export async function readBookings() {
  await ensureFile()
  const raw = await readFile(filePath, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function appendBooking(booking) {
  const bookings = await readBookings()
  bookings.push(booking)
  await writeFile(filePath, JSON.stringify(bookings, null, 2), 'utf-8')
  return booking
}
