'use client'

import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const forms = Array.from(document.querySelectorAll('main form'))
    if (!forms.length) return

    const mobileViewport = window.matchMedia('(max-width: 639px)')
    const updateVisibility = () => {
      const visible = forms.some((form) => {
        const bounds = form.getBoundingClientRect()
        return bounds.top < window.innerHeight && bounds.bottom > 0
      })
      setFormVisible(mobileViewport.matches && visible)
    }
    const observer = new IntersectionObserver(updateVisibility)

    forms.forEach((form) => observer.observe(form))
    mobileViewport.addEventListener('change', updateVisibility)

    return () => {
      observer.disconnect()
      mobileViewport.removeEventListener('change', updateVisibility)
    }
  }, [])

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        aria-hidden={formVisible}
        tabIndex={formVisible ? -1 : undefined}
        className={`flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 ${formVisible ? 'pointer-events-none opacity-0' : ''}`}
      >
        <img
          src="https://thesvg.org/icons/whatsapp/mono.svg"
          alt=""
          aria-hidden="true"
          className="size-7 brightness-0 invert"
        />
      </a>
    </div>
  )
}
