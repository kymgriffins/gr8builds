'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import { fadeUp, hoverLift, prefersReducedMotion } from "@/lib/motion"
import type { AppKey, HeroPaletteOption } from "@/lib/types"

interface CommandPaletteProps {
  options: HeroPaletteOption[]
  activeKey: AppKey
  onSelect: (key: AppKey) => void
  label?: string
}

export function CommandPalette({ options, activeKey, onSelect, label = "Switch modules" }: CommandPaletteProps) {
  const reduceMotion = prefersReducedMotion()
  const listRef = useRef<HTMLDivElement>(null)
  const [lastAnnouncement, setLastAnnouncement] = useState('')

  const activeOption = useMemo(() => options.find(option => option.key === activeKey) ?? options[0], [activeKey, options])

  const handleHotkey = useCallback((event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      const firstButton = listRef.current?.querySelector<HTMLButtonElement>('button')
      firstButton?.focus()
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleHotkey)
    return () => window.removeEventListener('keydown', handleHotkey)
  }, [handleHotkey])

  useEffect(() => {
    setLastAnnouncement(`${activeOption.label} selected`)
  }, [activeOption.label])

  const cycleOption = (direction: 1 | -1) => {
    const currentIndex = options.findIndex(option => option.key === activeOption.key)
    const nextIndex = (currentIndex + direction + options.length) % options.length
    onSelect(options[nextIndex].key)
  }

  return (
    <div className="w-full max-w-lg rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl shadow-[0_20px_80px_rgba(13,16,45,0.45)]">
      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-white/70">
        <span>{label}</span>
        <kbd className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/80">
          ⌘ K
        </kbd>
      </div>

      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className="mt-6 grid gap-2"
      >
        {options.map(option => (
          <motion.button
            key={option.key}
            type="button"
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${option.key === activeOption.key ? 'border-white/40 bg-white/10 text-white' : 'border-white/5 bg-white/0 text-white/70 hover:bg-white/5'}`}
            aria-selected={option.key === activeOption.key}
            role="tab"
            onClick={() => onSelect(option.key)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                cycleOption(1)
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                cycleOption(-1)
              }
            }}
            whileHover={reduceMotion ? {} : { y: -6, scale: 1.03, transition: { duration: 0.2 } }}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.3 }}
          >
            <div>
              <p className="text-sm font-semibold">{option.label}</p>
              <p className="text-xs text-white/60">{option.description}</p>
            </div>
            <span className="text-sm font-semibold text-white/80">↵</span>
          </motion.button>
        ))}
      </div>

      <motion.div
        className="mt-6 rounded-3xl bg-gradient-to-br from-white/15 to-white/5 p-5 text-white"
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Preview</p>
            <p className="mt-2 text-lg font-semibold">{activeOption.preview.heading}</p>
            <p className="mt-1 text-sm text-white/70">{activeOption.preview.summary}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-2">
          {activeOption.preview.highlights.map(highlight => (
            <div key={highlight} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
              {highlight}
            </div>
          ))}
        </div>
      </motion.div>

      <div aria-live="polite" className="sr-only">
        {lastAnnouncement}
      </div>
    </div>
  )
}

