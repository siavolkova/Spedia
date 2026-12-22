import { StrictMode, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { AnswerNote, AnswerOption, Appear, CourseProgress, MotionSettings, ResultSummary, ScreenSwitch, Segmented, StepHeader, SubjectTile, UnitList, useMotionTokens, type AnswerState } from '../ds'
import { SCREENS } from '../screens'
import { units } from '../screens/course-data'
import generated from '../generated/index.js'
import '../styles.css'
import './demo.css'

// Page for reviewing the animations one by one. Not part of the prototype.

function useSeen() {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return { ref, seen }
}

type ItemProps = { id: string; title: string; note: string; height: number; pad?: boolean; actions?: (replay: () => void) => ReactNode; children: ReactNode }
function Item({ id, title, note, height, pad = true, actions, children }: ItemProps) {
  const { ref, seen } = useSeen()
  const [run, setRun] = useState(0)
  const [zoom, setZoom] = useState(1)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setZoom(Math.min(1, e.contentRect.width / 390)))
    ro.observe(ref.current!)
    return () => ro.disconnect()
  }, [ref])
  const replay = () => setRun((r) => r + 1)
  return (
    <section className="item" id={id}>
      <h2>{title}</h2>
      <p className="t">{note}</p>
      <div className="shot" ref={ref} style={{ height: height * zoom }}>
        <div dir="rtl" style={{ zoom, height, padding: pad ? 20 : 0 }} key={run}>{seen && children}</div>
      </div>
      <div className="acts">{actions ? actions(replay) : <button className="b" onClick={replay}>Повторить</button>}</div>
    </section>
  )
}

function useLater() {
  const m = useMotionTokens()
  const ids = useRef<number[]>([])
  useEffect(() => () => ids.current.forEach(clearTimeout), [])
  return (ms: number, f: () => void) => { ids.current.push(window.setTimeout(f, m.s(ms) * 1000)) }
}

const Q = {
  wrong: { answers: ['First law of motion', 'Second law of motion', 'Third law of motion', 'Law of gravitation'], q: ['Which law says that every action has', 'an equal and opposite reaction?'], pick: 1, ok: 2, title: 'Not quite', why: 'When one body pushes another, it is pushed back just as hard. That is the third law.' },
  right: { answers: ['Joule', 'Newton', 'Watt', 'Pascal'], q: ['What is the unit of force?'], pick: 1, ok: 1, title: 'Correct, +10 pts', why: 'One newton gives a mass of 1 kg an acceleration of 1 m/s².' },
}
function Quiz({ kind }: { kind: 'right' | 'wrong' }) {
  const later = useLater()
  const [phase, setPhase] = useState(0)
  const c = Q[kind]
  useEffect(() => { later(500, () => setPhase(1)); later(1200, () => setPhase(2)) }, [])
  const wrong = kind === 'wrong'
  const state = (i: number): AnswerState => (phase === 0 ? 'idle' : phase === 1 ? (i === c.pick ? 'selected' : 'idle') : i === c.ok ? 'right' : i === c.pick ? 'wrong' : 'idle')
  return (
    <>
      <div className="rounded-card bg-sunk px-[18px] py-[18px] t-heading">{c.q.map((l) => <bdi key={l} className="block leading-[26px] whitespace-nowrap">{l}</bdi>)}</div>
      <div role="radiogroup" className="mt-[12px] flex flex-col gap-[10px]">
        {c.answers.map((a, i) => <AnswerOption key={a} letter={'ABCD'[i]} text={a} state={state(i)} delay={wrong && i === c.ok && phase === 2 ? 240 : 0} disabled />)}
      </div>
      <div className="mt-[12px]">{phase === 2 && <AnswerNote right={!wrong} title={c.title} delay={wrong ? 420 : 240}>{c.why}</AnswerNote>}</div>
    </>
  )
}

const FLOW = ['NewStage', 'NewGrade', 'NewTrack', 'NewAccountFilled']
function Flow({ at, dir, go }: { at: number; dir: 1 | -1; go: (d: 1 | -1) => void }) {
  const S = SCREENS[FLOW[at]]
  return <ScreenSwitch id={FLOW[at]} direction={dir}><S go={(t) => go(t === '@back' ? -1 : 1)} /></ScreenSwitch>
}
function FlowItem() {
  const [nav, setNav] = useState<{ at: number; dir: 1 | -1 }>({ at: 0, dir: 1 })
  const go = (d: 1 | -1) => setNav((n) => ({ at: Math.max(0, Math.min(3, n.at + d)), dir: d }))
  return (
    <Item id="s3" title="Переходы между экранами" height={700} pad={false}
      note="Вперёд экран приходит слева, назад справа (RTL). 260, уход 160. Можно нажимать Continue и стрелку назад на самом экране."
      actions={() => <><button className="b" disabled={nav.at === 3} onClick={() => go(1)}>Вперёд</button><button className="b" disabled={nav.at === 0} onClick={() => go(-1)}>Назад</button></>}>
      <Flow {...nav} go={go} />
    </Item>
  )
}

function Steps() {
  const later = useLater()
  const [step, setStep] = useState(1)
  useEffect(() => { later(900, () => setStep(2)); later(1900, () => setStep(3)); later(2900, () => setStep(4)) }, [])
  return <StepHeader step={step} of={4} />
}

const TABS = { lessons: 'SubjectPaidClosed', practice: 'Papers', materials: 'Solutions' } as const
function Tabs() {
  const [tab, setTab] = useState<keyof typeof TABS>('lessons')
  const later = useLater()
  useEffect(() => { later(900, () => setTab('practice')); later(1900, () => setTab('materials')) }, [])
  const Body = (generated as unknown as Record<string, { Body: React.FC }>)[TABS[tab]].Body
  return (
    <>
      <div className="px-[20px] pt-[20px]">
        <Segmented aria-label="Course" value={tab} onChange={setTab} options={[{ value: 'lessons', label: 'Lessons' }, { value: 'practice', label: 'Practice' }, { value: 'materials', label: 'Materials' }]} />
      </div>
      <Appear key={tab} y={0} ms={180}>
        <div className="relative h-[400px] overflow-hidden" dir="ltr"><div className="absolute left-0 h-[1000px] w-[390px]" style={{ top: -370 }}><Body /></div></div>
      </Appear>
    </>
  )
}

function Units() {
  const later = useLater()
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => { later(500, () => setOpen(0)) }, [])
  return <UnitList units={units(true)} open={open} onToggle={(i) => setOpen(open === i ? null : i)} />
}

const SUBJECTS = [['physics', 'Physics'], ['chemistry', 'Chemistry'], ['math', 'Math'], ['biology', 'Biology'], ['arabic', 'Arabic'], ['islam', 'Islam']]

function ScoreItem() {
  const [low, setLow] = useState(false)
  return (
    <Item id="s1" title="Кольцо результата" height={340}
      note="Дуга и счёт вместе, 900 с задержкой 150. Затем заголовок, время и очки по 240, шаг 60."
      actions={(r) => <><button className="b" onClick={() => { setLow(false); r() }}>4 из 5</button><button className="b" onClick={() => { setLow(true); r() }}>2 из 5</button></>}>
      {low
        ? <ResultSummary value={2} total={5} title="You're getting there" sub="Go over three questions and try again" time="6 min 12 s" points="+20 pts" />
        : <ResultSummary value={4} total={5} title="Great work" sub="One question to go over" time="5 min 54 s" points="+40 pts" />}
    </Item>
  )
}
function QuizItem() {
  const [kind, setKind] = useState<'right' | 'wrong'>('wrong')
  return (
    <Item id="s2" title="Ответ в квизе" height={532}
      note="Неверный: сдвиг 240, затем подсветка верного 160 с галочкой 220. Объяснение снизу 280."
      actions={(r) => <><button className="b" onClick={() => { setKind('wrong'); r() }}>Неверный ответ</button><button className="b" onClick={() => { setKind('right'); r() }}>Верный ответ</button></>}>
      <Quiz kind={kind} />
    </Item>
  )
}

function Page() {
  const [slow, setSlow] = useState(1)
  const [reduced, setReduced] = useState(false)
  return (
    <div className="wrap">
      <header className="head">
        <h1>Анимации Spedia</h1>
        <p>Восемь анимаций на компонентах прототипа. Время указано в миллисекундах. На замедлении удобно смотреть кривые.</p>
      </header>
      <div className="bar">
        <span>Скорость</span>
        {[[1, 'Обычная'], [2, '×0.5'], [4, '×0.25']].map(([v, l]) => <button key={v} className="b" aria-pressed={slow === v} onClick={() => setSlow(v as number)}>{l}</button>)}
        <i className="gap" />
        <button className="b" aria-pressed={reduced} onClick={() => setReduced(!reduced)}>Reduced motion</button>
      </div>
      <MotionSettings slow={slow} reduced={reduced}>
        <div className="grid2">
          <ScoreItem />
          <QuizItem />
          <FlowItem />
          <Item id="s4" title="Прогресс курса" height={132} note="Полоса растёт справа налево, процент считает вместе с ней. 700 с задержкой 200."><CourseProgress done={6} total={20} next="Next: Newton's Laws, lesson 7" /></Item>
          <Item id="s5" title="Шаги онбординга" height={72} pad={false} note="Заполняется только новый сегмент, 320. При возврате он же пустеет."><Steps /></Item>
          <Item id="s6" title="Табы курса" height={470} pad={false} note="Плашка на пружине, около 300. Контент проявляется за 180. Табы нажимаются."><Tabs /></Item>
          <Item id="s7" title="Раскрытие юнита" height={860} note="Высота и шеврон 300, уроки 200 с шагом 30. Юниты нажимаются."><Units /></Item>
          <Item id="s8" title="Карточки предметов" height={571} note="Появление 280 с шагом 40. При нажатии масштаб 0.98: 100 вниз, 180 обратно. Зажмите карточку.">
            <div className="grid grid-cols-2 gap-[12px]">{SUBJECTS.map(([img, t], i) => <Appear key={img} index={i}><SubjectTile image={`img/${img}.webp`} title={t} /></Appear>)}</div>
          </Item>
        </div>
      </MotionSettings>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<StrictMode><Page /></StrictMode>)
