import { Fragment, useEffect, useRef, useState } from 'react'
import { content } from './content.js'
import { useReader, useSlides, useWalkthrough } from './useLanding.js'
import { Icon, Symbols, SoundBars } from './components/Graphics.jsx'
import Features from './components/Features.jsx'
import Waitlist from './components/Waitlist.jsx'
import Waves from './components/Waves.jsx'

const { ui, hero, story, results, faq, waitlist, sections } = content
const assets = import.meta.env.BASE_URL + 'assets/'

function Brand() {
  return (
    <a className="brand" href="#intro" aria-label={ui.home}>
      <img width="35" height="39" src={assets + 'mark.svg'} alt="" />{content.service}
    </a>
  )
}

function Header({ active, speaking, onListen }) {
  const [open, setOpen] = useState(false)
  const mast = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    mast.current.querySelector('.links a').focus()
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      } else if (!mast.current.contains(event.target)) setOpen(false)
    }
    const close = () => setOpen(false)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', dismiss)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', dismiss)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <>
      <a className="skip" href="#intro">{ui.skip}</a>
      <header ref={mast} className={'mast' + (open ? ' menu-open' : '')}>
        <div className="mast-inner">
          <Brand />
          <nav className="links" id="links" aria-label={ui.mainNav}>
            {sections.map(({ id, label }) => (
              <a key={id} href={'#' + id} onClick={() => setOpen(false)}
                aria-current={active === id ? 'location' : undefined}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="listen" type="button" aria-pressed={speaking}
              onClick={() => { setOpen(false); onListen() }}>
              <Icon name={speaking ? 'pause' : 'voice'} />
              <span>{speaking ? ui.stop : ui.listen}</span>
            </button>
            <button ref={toggle} className="menu-toggle" type="button"
              aria-expanded={open} aria-label={open ? ui.menuClose : ui.menuOpen}
              aria-controls="links" onClick={() => setOpen(value => !value)}>
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
      <nav className="rail" aria-label={ui.slideNav}>
        {sections.map(({ id, label }) => (
          <a key={id} href={'#' + id} aria-label={label}
            aria-current={active === id ? 'location' : undefined} />
        ))}
      </nav>
    </>
  )
}

function Hero({ running, paused, onMotion, onLaunch }) {
  const figure = useRef(null)
  const [first, ...rest] = hero.title.split('\n')
  const motionLabel = paused ? hero.play : hero.pause

  function tilt(event) {
    if (paused || event.pointerType !== 'mouse') return
    figure.current.style.setProperty('--tilt-x', (event.clientX / innerWidth - .5) * 20 + 'px')
    figure.current.style.setProperty('--tilt-y', (event.clientY / innerHeight - .5) * 16 + 'px')
  }

  return (
    <>
      <Waves running={running} />
      <div className="inner intro-content" onPointerMove={tilt}>
        <div className="headline-copy">
          <h1 id="intro-heading"><span>{first}</span> <strong>{rest.join(' ')}</strong></h1>
          <p>{hero.subtitle}</p>
          <div className="hero-actions">
            <a className="primary launch" href="#features" onClick={onLaunch}>
              <Icon name="play" />{hero.demo}
            </a>
            <a className="signup" href="#waitlist">{hero.cta}</a>
          </div>
        </div>
        <div className="figure" ref={figure} aria-hidden="true">
          <div className="ground" />
          <div className="floater"><img width="1254" height="1254" fetchPriority="high" src={assets + 'doc-agent.webp'} alt="" /></div>
          <div className="bubble"><SoundBars /></div>
          <div className="star star-big" /><div className="star star-little" /><div className="pearl" />
        </div>
      </div>
      <a className="scroll-cue" href="#features" aria-label={hero.next}>
        <span aria-hidden="true" className="mouse" /><span>{hero.scroll}</span>
      </a>
      <button className="motion" type="button" aria-label={motionLabel} title={motionLabel} onClick={onMotion}>
        <Icon name={paused ? 'play' : 'pause'} />
      </button>
    </>
  )
}

function Story({ stop }) {
  const dialog = useRef(null)
  function showResults() {
    stop()
    dialog.current.showModal()
  }
  function onBackdrop(event) {
    if (event.target !== dialog.current) return
    const rect = dialog.current.getBoundingClientRect()
    const { clientX: x, clientY: y } = event
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) dialog.current.close()
  }

  return (
    <>
      <div className="story-photo">
        <img src={assets + 'document-camera.webp'} loading="lazy" width="1536" height="1024" alt={story.alt} />
      </div>
      <div className="inner">
        <div className="story-copy">
          <p className="eyebrow">{story.eyebrow}</p>
          <h2 id="story-heading">{story.title}</h2>
          {story.paragraphs.map(text => <p key={text}>{text}</p>)}
          <button type="button" className="results-button" aria-haspopup="dialog" onClick={showResults}>{story.results}</button>
        </div>
      </div>
      <dialog ref={dialog} id="results" aria-labelledby="results-heading" onClick={onBackdrop}>
        <form method="dialog"><button aria-label={ui.close}><Icon name="close" /></button></form>
        <h2 id="results-heading">{results.title}</h2>
        <p>{results.desc}</p>
        <dl>
          {results.items.map(row => (
            <Fragment key={row.label}>
              <dt>{row.label}</dt>
              <dd><b>{row.value}</b>{row.detail}</dd>
            </Fragment>
          ))}
        </dl>
        <p className="caveat">{results.caveat}</p>
      </dialog>
    </>
  )
}

function Faq({ open, onToggle, onLaunch }) {
  return (
    <div className="inner faq-content">
      <div>
        <p className="eyebrow">{faq.eyebrow}</p>
        <h2 id="faq-heading">{faq.title}</h2>
      </div>
      <div className="questions">
        {faq.items.map((item, index) => (
          <details key={item.q} open={open.includes(index)}
            onToggle={e => onToggle(index, e.currentTarget.open)}>
            <summary>{item.q}</summary>
            <p>{item.a}{item.link && <> <a href="#features" onClick={onLaunch}>{item.link}</a></>}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

function Footer() {
  const { credit, repo, newWindow, url } = content.footer
  return (
    <footer>
      <div className="footer-inner">
        <Brand />
        <span>{credit}</span>
        <a className="repo" href={url} target="_blank" rel="noopener noreferrer">
          <Icon name="github" />{repo}<span className="sr-only"> {newWindow}</span>
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  const { active, paused, visible, toggleMotion } = useSlides()
  const { speaking, notice, stop, read } = useReader()
  const demo = useWalkthrough(active, visible, paused, stop)
  const [open, setOpen] = useState([0])

  function toggleQuestion(index, expanded) {
    if (open.includes(index) === expanded) return
    stop()
    setOpen(previous => expanded ? [...previous, index] : previous.filter(i => i !== index))
  }

  function listen() {
    demo.onPause()
    const step = content.features.steps[demo.scene]
    const last = faq.items[open.at(-1)]
    const speech = {
      intro: [hero.title, hero.subtitle],
      features: [step.title, step.desc, step.example, step.prompt],
      story: [story.title, ...story.paragraphs],
      faq: last ? [last.q, last.a] : [faq.empty],
      waitlist: [waitlist.title, waitlist.desc],
    }
    read(speech[active].join(' '))
  }

  const slides = {
    intro: <Hero running={visible && active === 'intro' && !paused} paused={paused} onMotion={toggleMotion} onLaunch={demo.onLaunch} />,
    features: <Features {...demo} />,
    story: <Story stop={stop} />,
    faq: <Faq open={open} onToggle={toggleQuestion} onLaunch={demo.onLaunch} />,
  }

  return (
    <>
      <Symbols />
      <Header active={active} speaking={speaking} onListen={listen} />
      <main>
        {sections.map(({ id }) => id === 'waitlist'
          ? <Waitlist key={id}><Footer /></Waitlist>
          : <section key={id} className={'slide ' + id + (active === id ? ' in-view' : '')}
              id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
              {slides[id]}
            </section>
        )}
      </main>
      <div role="status" className="notice" hidden={!notice}>{notice}</div>
    </>
  )
}
