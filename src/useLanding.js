import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from './content.js'

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useSlides() {
  const [active, setActive] = useState('intro')
  const [paused, setPaused] = useState(motionPreference.matches)
  const [visible, setVisible] = useState(!document.hidden)

  useEffect(() => {
    const slides = content.sections.map(({ id }) => document.getElementById(id))
    const target = slides.find(slide => '#' + slide.id === location.hash)
    if (target) target.scrollIntoView({ behavior: 'instant' })

    function sync() {
      const current = slides.find(slide => slide.getBoundingClientRect().bottom > innerHeight / 2)
      if (current) setActive(current.id)
    }
    function navigate(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return
      if (event.target.closest('input, textarea, select, [contenteditable]')) return
      const current = slides.findIndex(slide => slide.getBoundingClientRect().bottom > innerHeight / 2)
      if (current < 0) return
      const rect = slides[current].getBoundingClientRect()
      const above = rect.top >= -2 ? current - 1 : -1
      const below = rect.bottom <= innerHeight + 2 ? current + 1 : -1
      const destinations = {
        PageUp: above, ArrowUp: above, PageDown: below, ArrowDown: below,
        Home: 0, End: slides.length - 1,
      }
      const next = slides[destinations[event.key]]
      if (!next) return
      event.preventDefault()
      next.focus({ preventScroll: true })
      next.scrollIntoView()
    }
    const updateVisibility = () => setVisible(!document.hidden)
    const updateMotion = event => setPaused(event.matches)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    document.addEventListener('keydown', navigate)
    document.addEventListener('visibilitychange', updateVisibility)
    motionPreference.addEventListener('change', updateMotion)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      document.removeEventListener('keydown', navigate)
      document.removeEventListener('visibilitychange', updateVisibility)
      motionPreference.removeEventListener('change', updateMotion)
    }
  }, [])

  useEffect(() => {
    document.body.dataset.active = active
    document.documentElement.classList.toggle('paused', paused)
  }, [active, paused])

  return { active, paused, visible, toggleMotion: () => setPaused(value => !value) }
}

// The web demo speaks the current section and never requests microphone access.
export function useReader() {
  const current = useRef(null)
  const [speaking, setSpeaking] = useState(false)
  const [notice, setNotice] = useState('')

  const stop = useCallback(() => {
    if (!current.current) return
    current.current = null
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  useEffect(() => stop, [stop])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 5500)
    return () => clearTimeout(timer)
  }, [notice])

  function read(text) {
    if (current.current) return stop()
    const synth = window.speechSynthesis
    if (!synth || !window.SpeechSynthesisUtterance) return setNotice(content.ui.noSpeech)
    setNotice('')
    const speech = new SpeechSynthesisUtterance(text)
    speech.lang = 'ko-KR'
    const voices = synth.getVoices().filter(v => v.lang.startsWith('ko'))
    if (voices.length) speech.voice = voices.find(v => v.localService) || voices[0]
    current.current = speech
    speech.onend = speech.onerror = event => {
      if (current.current !== speech) return
      current.current = null
      setSpeaking(false)
      if (event.type === 'error') setNotice(content.ui.speechError)
    }
    setSpeaking(true)
    synth.speak(speech)
  }
  return { speaking, notice, read, stop }
}

export function useWalkthrough(active, visible, paused, stop) {
  const [scene, setScene] = useState(0)
  const [mode, setMode] = useState('idle')
  const requested = useRef(false)
  const last = content.features.steps.length - 1
  const playing = mode === 'playing'

  useEffect(() => {
    stop()
    if (!visible || active !== 'features' || paused) setMode('idle')
    if (active === 'features' && requested.current) {
      requested.current = false
      if (!paused && visible) setMode('playing')
    }
  }, [active, visible, paused, stop])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (scene === last) setMode('idle')
      else setScene(scene + 1)
    }, 5500)
    return () => clearTimeout(timer)
  }, [scene, playing, last])

  useEffect(() => {
    function escape(event) {
      if (event.key !== 'Escape') return
      setMode('idle')
      stop()
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [stop])

  function select(index) {
    stop()
    setScene(index)
    setMode('idle')
  }

  return {
    scene, playing, frozen: mode === 'paused',
    onSelect: select,
    onLaunch() {
      select(0)
      requested.current = true
    },
    onPause() {
      if (playing) setMode('paused')
    },
    onPlay() {
      stop()
      if (scene === last && mode === 'idle') setScene(0)
      setMode(playing ? 'paused' : 'playing')
    },
  }
}
