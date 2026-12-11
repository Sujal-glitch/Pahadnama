import { useCallback, useEffect, useRef, type ReactNode } from 'react'

interface ModalDialogProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
}

export function ModalDialog({ open, onClose, labelledBy, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const restoreFocus = useCallback(() => {
    const prev = previousFocusRef.current
    if (prev && prev.isConnected) {
      prev.focus()
    }
    previousFocusRef.current = null
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (
        document.activeElement instanceof HTMLElement &&
        !dialog.contains(document.activeElement)
      ) {
        previousFocusRef.current = document.activeElement
      }
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
      restoreFocus()
    }
  }, [open, restoreFocus])

  // Restore focus only on real unmount (checked next frame so React StrictMode remounts are unaffected)
  useEffect(() => {
    const dialog = dialogRef.current
    return () => {
      window.requestAnimationFrame(() => {
        if (!dialog?.isConnected) {
          restoreFocus()
        }
      })
    }
  }, [restoreFocus])

  // Fallback for browsers without native `closedby="any"` support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const clickedInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width

      if (!clickedInside) {
        dialog.close()
      }
    }

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', handleBackdropClick)
      return () => dialog.removeEventListener('click', handleBackdropClick)
    }
  }, [])

  const handleClose = () => {
    if (dialogRef.current?.open) return
    onClose()
    restoreFocus()
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={labelledBy}
      onClose={handleClose}
      className="editorial-modal"
    >
      {children}
    </dialog>
  )
}
