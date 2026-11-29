import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { Q, P } from './data.js'
import { createScene } from './three/createScene.js'

const Words = ({ text }) => (
  <>
    {text.split(' ').map((w, i) => (
      <Fragment key={i}>
        <span className="word" style={{ animationDelay: `${i * 0.09 + 0.1}s` }}>{w}</span>{' '}
      </Fragment>
    ))}
  </>
)

export default function App() {
  const canvasRef = useRef(null)
  const scene = useRef(null)
  const lock = useRef(false)
  const timer = useRef(null)
  const [screen, setScreen] = useState('intro') // intro | quiz | result
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState([])
  const [picked, setPicked] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    scene.current = createScene(canvasRef.current)
    return () => { clearTimeout(timer.current); scene.current?.dispose() }
  }, [])

  const persona = useMemo(() => {
    const tr = [0, 0, 0, 0]
    answers.forEach((a, qi) => { tr[(a + qi) % 4]++ })
    return tr.indexOf(Math.max(...tr))
  }, [answers])

  const begin = () => {
    scene.current.start()
    setAnswers([]); setIdx(0); setPicked(null); setScreen('quiz')
  }

  const pick = (i) => {
    if (lock.current) return
    lock.current = true
    setPicked(i)
    const next = [...answers]; next[idx] = i
    setAnswers(next)
    scene.current.setAnswers(next)
    scene.current.launch(idx, i, () => scene.current.apply())
    timer.current = setTimeout(() => {
      lock.current = false
      setPicked(null)
      if (idx < Q.length - 1) setIdx(idx + 1)
      else { scene.current.finish(); setScreen('result') }
    }, 1300)
  }

  const back = () => {
    if (!idx || lock.current) return
    const a = answers.slice(0, idx - 1)
    setAnswers(a); setIdx(idx - 1); scene.current.back(a)
  }

  const retake = () => {
    scene.current.reset()
    setAnswers([]); setIdx(0); setScreen('quiz')
  }

  const save = async () => {
    const txt = `My whiskmith persona: ${P[persona][0]}\n` + answers.map((a, qi) => Q[qi][1][a][1]).join(', ')
    try { await navigator.clipboard.writeText(txt); setCopied('Copied to clipboard ✓') }
    catch { setCopied('Copy blocked: select your result text') }
    setTimeout(() => setCopied(false), 2200)
  }

  const [question, options] = Q[idx]

  return (
    <>
      <div className="blob b1" /><div className="blob b2" />
      <canvas id="c" ref={canvasRef} aria-hidden="true" />
      <div className="logo">whiskmith</div>

      <section className={'scr' + (screen === 'intro' ? ' on' : '')} id="intro">
        <h1><Words text="Craft your drink persona" /></h1>
        <p className="sub">Seven quick questions, one layered drink made only for you.</p>
        <button className="btn" onClick={begin}>Whisk Your Vibe</button>
      </section>

      <section className={'scr' + (screen === 'quiz' ? ' on' : '')} id="quiz">
        <div className="w">
          <div className="top">
            <button id="back" onClick={back} style={{ visibility: idx ? 'visible' : 'hidden' }}>← Back</button>
            <span>{idx + 1} / {Q.length}</span>
          </div>
          <div className="bar"><i style={{ width: `${((idx + 1) / Q.length) * 100}%` }} /></div>
          <h2 key={idx}><Words text={question} /></h2>
          <div id="opts">
            {options.map((o, i) => (
              <button key={`${idx}-${i}`} className={'opt' + (picked === i ? ' pk' : '')}
                style={{ animationDelay: `${0.25 + i * 0.08}s` }} onClick={() => pick(i)}>
                {o[0]}
              </button>
            ))}
          </div>
          <div className="chips">
            {answers.map((a, qi) => <span key={`${qi}-${a}`} className="chip">{Q[qi][1][a][1]}</span>)}
          </div>
        </div>
      </section>

      <section className={'scr' + (screen === 'result' ? ' on' : '')} id="res">
        <div className="eyebrow">Your drink persona</div>
        {screen === 'result' && <h1 key={persona}><Words text={P[persona][0]} /></h1>}
        <p className="sub">{P[persona][1]}</p>
        <div className="chips">
          {screen === 'result' && answers.map((a, qi) => (
            <span key={qi} className="chip" style={{ animationDelay: `${qi * 0.1 + 0.4}s` }}>{Q[qi][1][a][1]}</span>
          ))}
        </div>
        <div className="acts">
          <button className="btn" onClick={save}>{copied || 'Save drink card'}</button>
          <button className="btn ghost" onClick={retake}>Retake quiz</button>
        </div>
      </section>
    </>
  )
}
