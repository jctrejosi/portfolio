import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { ArrowUpRightIcon, CloseIcon } from '@/components/icons'
import type { Project } from '@/pages/Home/sources'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const { name, url, type, description, image, embed = true } = project
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (!focusables || focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return createPortal(
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal modal--project"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-desc"
        ref={dialogRef}
      >
        <div className="project-modal-header">
          <div>
            <p className="modal-label">{type}</p>
            <h3 className="project-modal-title" id="project-modal-title">
              {name}
            </h3>
          </div>
          <div className="project-modal-actions">
            <a
              className="button button--ghost"
              href={url}
              target="_blank"
              rel="noreferrer noopener"
            >
              Abrir en nueva pestaña
              <ArrowUpRightIcon className="button-icon" />
            </a>
            <button
              type="button"
              className="modal-close"
              aria-label="Cerrar"
              onClick={onClose}
              ref={closeRef}
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <p className="modal-intro" id="project-modal-desc">
          {description}
        </p>

        {embed ? (
          <div className="project-frame-wrap">
            <iframe className="project-frame" src={url} title={`Sitio de ${name}`} />
          </div>
        ) : (
          <div className="project-fallback">
            <img
              className="project-fallback-image"
              src={image}
              alt={`Captura de ${name}`}
            />
            <p className="project-fallback-text">
              {name} no permite mostrarse dentro de otra página por seguridad. Ábrelo
              en una pestaña nueva para interactuar con el sitio.
            </p>
            <a
              className="button button--primary"
              href={url}
              target="_blank"
              rel="noreferrer noopener"
            >
              Abrir {name}
              <ArrowUpRightIcon className="button-icon" />
            </a>
          </div>
        )}

        {embed && (
          <p className="project-frame-note">
            Algunos sitios bloquean la incrustación. Si no carga aquí, usa “Abrir en
            nueva pestaña”.
          </p>
        )}
      </div>
    </div>,
    document.body
  )
}
