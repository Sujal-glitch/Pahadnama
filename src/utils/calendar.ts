export interface CallSlotRequest {
  name: string
  phone: string
  date: string
  slotLabel: string
  slotStartHour24: number
  slotStartMinute: number
  durationMinutes?: number
  notes?: string
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatUtcIcsStamp(dateStr: string, hour24: number, minute: number, addMinutes = 0): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  // Convert IST (+05:30) to UTC accurately without timezone drift
  const istMs = Date.UTC(year, (month || 1) - 1, day || 1, hour24, minute, 0)
  const utcMs = istMs - (5 * 60 + 30) * 60 * 1000 + addMinutes * 60 * 1000
  const d = new Date(utcMs)
  return (
    `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}` +
    `T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}00Z`
  )
}

export function buildGoogleCalendarUrl(req: CallSlotRequest): string {
  const duration = req.durationMinutes ?? 20
  const start = formatUtcIcsStamp(req.date, req.slotStartHour24, req.slotStartMinute, 0)
  const end = formatUtcIcsStamp(req.date, req.slotStartHour24, req.slotStartMinute, duration)
  const title = `Pahadnama Mountain Host Call — ${req.name.trim() || 'Guest'}`
  const details = [
    'Our Mountain Host will call you at your scheduled slot to plan your route, cabs, and permits, then continue on WhatsApp/Calls.',
    `Guest Name: ${req.name.trim()}`,
    `Callback Number: ${req.phone.trim()}`,
    req.notes?.trim() ? `Trip Notes: ${req.notes.trim()}` : null,
    'Desk Reference: hello@pahadnama.online',
  ]
    .filter(Boolean)
    .join('\n')

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location: 'Phone / WhatsApp Callback (Pahadnama Local Desk)',
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function buildIcsContent(req: CallSlotRequest): string {
  const duration = req.durationMinutes ?? 20
  const start = formatUtcIcsStamp(req.date, req.slotStartHour24, req.slotStartMinute, 0)
  const end = formatUtcIcsStamp(req.date, req.slotStartHour24, req.slotStartMinute, duration)
  const uid = `pahadnama-call-${req.date}-${req.slotStartHour24}${pad2(req.slotStartMinute)}@pahadnama.online`
  const safeNotes = (req.notes ?? '').replace(/\r?\n/g, ' ').trim()
  const description = [
    'Our Mountain Host will call you at this scheduled time to plan your Sikkim or Darjeeling trip and continue on WhatsApp.',
    `Guest: ${req.name.trim()}`,
    `Phone: ${req.phone.trim()}`,
    safeNotes ? `Notes: ${safeNotes}` : null,
  ]
    .filter(Boolean)
    .join('\\n')

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pahadnama Journeys//Mountain Host Desk//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Pahadnama Mountain Host Call (${req.name.trim() || 'Guest'})`,
    `DESCRIPTION:${description}`,
    'LOCATION:Phone / WhatsApp Callback',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadCallIcs(req: CallSlotRequest): void {
  const content = buildIcsContent(req)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `pahadnama-mountain-host-call-${req.date}.ics`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
