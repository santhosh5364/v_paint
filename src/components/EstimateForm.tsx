import type { FormEvent } from 'react'
import { useState } from 'react'
import { CONTACT, PRIMARY_PHONE, getWhatsAppLink } from '../data/contact'
import { SERVICES } from '../data/services'
import './EstimateForm.css'

type FormState = {
  name: string
  phone: string
  service: string
  message: string
}

const INITIAL_STATE: FormState = {
  name: '',
  phone: '',
  service: SERVICES[0]?.title ?? '',
  message: '',
}

export function EstimateForm() {
  const [formState, setFormState] = useState<FormState>(INITIAL_STATE)
  const [status, setStatus] = useState<'idle' | 'ready'>('idle')

  function handleChangeName(event: FormEvent<HTMLInputElement>) {
    const value = event.currentTarget.value
    setFormState((previous) => ({ ...previous, name: value }))
  }

  function handleChangePhone(event: FormEvent<HTMLInputElement>) {
    const value = event.currentTarget.value
    setFormState((previous) => ({ ...previous, phone: value }))
  }

  function handleChangeService(event: FormEvent<HTMLSelectElement>) {
    const value = event.currentTarget.value
    setFormState((previous) => ({ ...previous, service: value }))
  }

  function handleChangeMessage(event: FormEvent<HTMLTextAreaElement>) {
    const value = event.currentTarget.value
    setFormState((previous) => ({ ...previous, message: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = [
      'Painting estimate request',
      `Name: ${formState.name}`,
      `Phone: ${formState.phone}`,
      `Service: ${formState.service}`,
      `Details: ${formState.message || '—'}`,
    ].join('\n')

    setStatus('ready')
    window.open(getWhatsAppLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="estimate-form" onSubmit={handleSubmit}>
      <div className="estimate-form__field">
        <label htmlFor="estimate-name">Name</label>
        <input
          id="estimate-name"
          name="name"
          required
          autoComplete="name"
          value={formState.name}
          onInput={handleChangeName}
        />
      </div>

      <div className="estimate-form__field">
        <label htmlFor="estimate-phone">Phone</label>
        <input
          id="estimate-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={formState.phone}
          onInput={handleChangePhone}
        />
      </div>

      <div className="estimate-form__field">
        <label htmlFor="estimate-service">Service</label>
        <select
          id="estimate-service"
          name="service"
          value={formState.service}
          onChange={handleChangeService}
        >
          {SERVICES.map(renderServiceOption)}
        </select>
      </div>

      <div className="estimate-form__field">
        <label htmlFor="estimate-message">Project details</label>
        <textarea
          id="estimate-message"
          name="message"
          rows={4}
          placeholder="Rooms, finish preference, timeline…"
          value={formState.message}
          onInput={handleChangeMessage}
        />
      </div>

      <button type="submit" className="button button--primary estimate-form__submit">
        Send via WhatsApp
      </button>

      <p className="estimate-form__hint">
        Or call{' '}
        <a href={`tel:${PRIMARY_PHONE.tel}`}>{PRIMARY_PHONE.display}</a>
        {' / '}
        <a href={`tel:${CONTACT.phones[1].tel}`}>{CONTACT.phones[1].display}</a>
        {' · '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        {status === 'ready' ? ' — WhatsApp draft opened.' : '.'}
      </p>
    </form>
  )
}

function renderServiceOption(service: (typeof SERVICES)[number]) {
  return (
    <option key={service.id} value={service.title}>
      {service.title}
    </option>
  )
}
