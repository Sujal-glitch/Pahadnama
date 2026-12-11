import { useMemo, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { CALL_TIME_SLOTS, BRAND, buildWhatsAppUrl } from '../data/siteConfig'
import { buildGoogleCalendarUrl, downloadCallIcs } from '../utils/calendar'
import { ModalDialog } from './ModalDialog'

interface ScheduleCallModalProps {
  open: boolean
  onClose: () => void
  initialNote?: string
}

function getTomorrowIsoDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10)
}

export function ScheduleCallModal({ open, onClose, initialNote = '' }: ScheduleCallModalProps) {
  const [date, setDate] = useState<string>(getTomorrowIsoDate)
  const [slotId, setSlotId] = useState<string>(CALL_TIME_SLOTS[1].id)
  const [name, setName] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [notesDraft, setNotesDraft] = useState<string | null>(null)
  const notes = notesDraft ?? initialNote
  const [errorMsg, setErrorMsg] = useState<string>('')
  const [bookedRequest, setBookedRequest] = useState<{
    googleUrl: string
    summary: string
    date: string
    slotLabel: string
  } | null>(null)

  const selectedSlot = useMemo(
    () => CALL_TIME_SLOTS.find((s) => s.id === slotId) ?? CALL_TIME_SLOTS[0],
    [slotId]
  )

  const handleConfirm = (event: FormEvent) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.trim()

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name so our Mountain Host knows who to ask for.')
      return
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number for the callback.')
      return
    }
    if (!date || date < getTodayIsoDate()) {
      setErrorMsg('Please choose today or an upcoming travel-planning date.')
      return
    }

    setErrorMsg('')
    const requestPayload = {
      name: cleanName,
      phone: cleanPhone,
      date,
      slotLabel: selectedSlot.label,
      slotStartHour24: selectedSlot.hour24,
      slotStartMinute: selectedSlot.minute,
      notes: notes.trim(),
    }

    const googleUrl = buildGoogleCalendarUrl(requestPayload)
    downloadCallIcs(requestPayload)

    setBookedRequest({
      googleUrl,
      summary: `${cleanName} · ${date} · ${selectedSlot.label}`,
      date,
      slotLabel: selectedSlot.label,
    })
    toast.success('Calendar reminder (.ics) downloaded! Our Mountain Host slot is ready.')
  }

  return (
    <ModalDialog
      open={open}
      onClose={() => {
        setNotesDraft(null)
        onClose()
      }}
      labelledBy="schedule-call-title"
    >
      <div className="max-h-[85vh] overflow-y-auto overscroll-contain p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <span className="font-mono-tag text-xs text-brass-deep">
              Mountain Host · Office Hours Callback
            </span>
            <h3
              id="schedule-call-title"
              className="font-display mt-1 text-3xl leading-tight font-normal text-forest"
            >
              Schedule a Call with Your Mountain Host
            </h3>
            <p className="mt-1.5 text-sm text-forest-secondary">
              Pick a 20-minute window. Our Mountain Host calls you directly at that exact time to onboard your plan and continue smoothly on WhatsApp/Calls.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setNotesDraft(null)
              onClose()
            }}
            aria-label="Close schedule a call modal"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-parchment text-forest hover:border-brass"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {bookedRequest ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-[8px] border border-brass bg-parchment-deep/65 p-4">
              <p className="font-mono-tag text-xs text-brass-deep">Slot Locked &amp; Reminder Downloaded</p>
              <p className="font-display mt-1 text-2xl text-forest">{bookedRequest.summary}</p>
              <p className="mt-2 text-sm text-forest-secondary">
                Your <code>.ics</code> reminder works on Apple Calendar, Android, Outlook, and Google Calendar without needing Google Meet. Tap below if you also want to save it in Google Calendar or notify our desk immediately:
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={bookedRequest.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
              >
                Add to Google Calendar →
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Namaste Pahadnama Mountain Host! I scheduled a callback for ${bookedRequest.date} (${bookedRequest.slotLabel}). Name: ${name}, Phone: ${phone}${notes ? `, Notes: ${notes}` : ''}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-brass bg-parchment px-5 py-2.5 text-xs font-semibold text-forest hover:bg-parchment-deep"
              >
                Confirm Slot on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setBookedRequest(null)}
                className="min-h-11 cursor-pointer rounded-full border border-hairline px-4 py-2 text-xs font-medium text-forest-secondary hover:border-brass hover:text-forest"
              >
                Change Slot
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="call-date" className="block text-xs font-semibold text-forest">
                  Preferred Date
                </label>
                <input
                  id="call-date"
                  type="date"
                  min={getTodayIsoDate()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1.5 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest focus:border-brass focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="call-name" className="block text-xs font-semibold text-forest">
                  Your Full Name
                </label>
                <input
                  id="call-name"
                  type="text"
                  maxLength={50}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  required
                  className="mt-1.5 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest placeholder:text-forest-secondary/60 focus:border-brass focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-forest">
                Pick an Office-Hours Time Slot (IST)
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CALL_TIME_SLOTS.map((slot) => {
                  const isSelected = slot.id === slotId
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSlotId(slot.id)}
                      className={`min-h-11 cursor-pointer rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                        isSelected
                          ? 'border-forest bg-forest text-parchment'
                          : 'border-hairline bg-parchment text-forest-secondary hover:border-brass hover:text-forest'
                      }`}
                    >
                      {slot.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="call-phone" className="block text-xs font-semibold text-forest">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="call-phone"
                  type="tel"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  required
                  className="mt-1.5 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest placeholder:text-forest-secondary/60 focus:border-brass focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="call-notes" className="block text-xs font-semibold text-forest">
                  Destinations / Crew Note (Optional)
                </label>
                <input
                  id="call-notes"
                  type="text"
                  maxLength={120}
                  value={notes}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="e.g. Sikkim 6D · 4 adults, 1 child"
                  className="mt-1.5 min-h-11 w-full rounded-[8px] border border-hairline bg-parchment px-3 py-2 text-base text-forest placeholder:text-forest-secondary/60 focus:border-brass focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="rounded-[8px] border border-error/40 bg-error/5 px-3 py-2 text-xs font-medium text-error">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <p className="text-xs text-forest-secondary">
                Instant <code>.ics</code> + Google Calendar link · Zero spam calls.
              </p>
              <button
                type="submit"
                className="min-h-11 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-xs font-semibold text-parchment hover:opacity-90"
              >
                Lock Slot &amp; Download Reminder
              </button>
            </div>
          </form>
        )}

        <p className="mt-4 border-t border-hairline pt-3 text-xs text-forest-secondary">
          Direct desk email: <span className="font-medium text-forest">{BRAND.email}</span> · Darjeeling &amp; Gangtok Mountain Hosts
        </p>
      </div>
    </ModalDialog>
  )
}
