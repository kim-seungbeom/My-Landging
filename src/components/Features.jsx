import { Fragment } from 'react'
import { content } from '../content.js'
import { Icon, SoundBars } from './Graphics.jsx'

const t = content.features

function SampleDocument() {
  const sample = t.document
  return (
    <div className="viewfinder">
      <div className="paper">
        <b>{sample.title}</b>
        <i className="printed" />
        {sample.sections.map((label, index) => (
          <Fragment key={label}>
            <div className="print-title">{label}</div>
            <i className="printed short" />
            <div className={index === 1 ? 'choices target' : 'choices'}>
              <span>{sample.choices[0]}</span>
              <span>{sample.choices[1]}{index === 1 && <i className="tip" />}</span>
            </div>
          </Fragment>
        ))}
        <div className="sign">{sample.signature}</div>
        <div className="scan" />
      </div>
      <div className="brackets"><i /><i /><i /><i /></div>
      <div className="reading">
        <small>{sample.text}</small>
        <b>{sample.title}</b>
        <p><mark>{sample.excerpt}</mark></p>
      </div>
      <div className="answer">
        <span>{sample.question}</span>
        <p>{sample.answer}</p>
        <small>{sample.source}</small>
      </div>
    </div>
  )
}

export default function Features({ scene, playing, frozen, onSelect, onPlay }) {
  const step = t.steps[scene]
  const action = playing ? t.pause : frozen ? t.resume : scene === t.steps.length - 1 ? t.replay : t.play
  return (
    <div className="inner feature-content">
      <div className="feature-copy">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="features-heading">{t.title}</h2>
        <div className="steps">
          {t.steps.map(({ title, icon, desc }, index) => (
            <div className="step" key={icon}>
              <button type="button" aria-expanded={scene === index} aria-controls={icon + '-text'} onClick={() => onSelect(index)}>
                <Icon name={icon} />{title}
              </button>
              <p id={icon + '-text'} hidden={scene !== index}>{desc}</p>
            </div>
          ))}
        </div>
        <button className="demo-control" type="button" onClick={onPlay}>
          <Icon name={playing ? 'pause' : 'play'} /><span>{action}</span>
        </button>
      </div>
      <div className={frozen ? 'demo frozen' : 'demo'} data-scene={scene}>
        <div className="phone" aria-hidden="true">
          <div className="display">
            <div className="island" />
            <div className="demo-top">
              <img src={import.meta.env.BASE_URL + 'assets/mark.svg'} width="20" height="24" alt="" />
              {content.service}
            </div>
            <SampleDocument />
            <div className="announcement"><SoundBars /><p>{step.prompt}</p></div>
          </div>
        </div>
        <span className="sample-note">{t.sample}</span>
        <p className="sr-only">{step.example} {step.prompt}</p>
      </div>
    </div>
  )
}
