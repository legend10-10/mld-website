'use client'
import { useRef } from 'react'
import { Chevron, Close } from '../Icons'

export function TeamBio({
  label,
  closeLabel,
  name,
  role,
  children,
}: {
  label: string
  closeLabel: string
  name: string
  role: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" className="link-arrow link-arrow--button" onClick={() => ref.current?.showModal()}>
        <span>{label}</span>
        <Chevron className="link-arrow__icon" />
      </button>
      <dialog
        ref={ref}
        className="dialog"
        aria-label={name}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close()
        }}
      >
        <div className="dialog__inner">
          <button type="button" className="icon-btn dialog__close" onClick={() => ref.current?.close()} aria-label={closeLabel}>
            <Close />
          </button>
          <h2 className="dialog__title">{name}</h2>
          {role && <p className="person__role">{role}</p>}
          {children}
        </div>
      </dialog>
    </>
  )
}
