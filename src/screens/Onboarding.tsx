import { useState } from 'react'
import {
  AvatarPicker, Button, Checkbox, CodeInput, Divider, Icon, LinkButton, OptionCard, PhoneField, Screen,
  Segmented, StepHeader, TextField, Title,
} from '../ds'
import type { ScreenProps } from './types'

const STAGES = [
  { value: 'primary', title: 'Primary', hint: 'Grades 1 to 6', grades: [1, 2, 3, 4, 5, 6] },
  { value: 'middle', title: 'Middle school', hint: 'Grades 7 to 9', grades: [7, 8, 9] },
  { value: 'high', title: 'High school', hint: 'Grades 10 to 12', grades: [10, 11, 12] },
]

// What the student picked so far. Kept between the steps of onboarding.
const picked = { stage: 'high', grade: 11, track: 'science' }

// 1. Sign up by phone number or by username.
export function SignUp({ go, mode: start = 'phone' }: ScreenProps & { mode?: 'phone' | 'username' }) {
  const [mode, setMode] = useState(start)
  return (
    <Screen footer={<p className="m-0 text-center t-fine text-muted"><bdi>By continuing you agree to the Terms and Privacy Policy</bdi></p>}>
      <img src="img/logo.webp" alt="Spedia" className="mt-[22px] h-[37px] w-[114px] object-contain" />
      <div className="mt-[18.5px]"><Title sub="Create an account to start learning">Welcome to Spedia</Title></div>
      <div className="mt-[14.5px]">
        <Segmented aria-label="Sign up with" value={mode} onChange={setMode}
          options={[{ value: 'phone', label: 'Mobile number' }, { value: 'username', label: 'Username' }]} />
      </div>
      {mode === 'phone'
        ? <div className="mt-[15px]"><PhoneField label="Mobile number" placeholder="Enter mobile number" /></div>
        : (
          <div className="mt-[15px] flex flex-col gap-[15px]">
            <TextField label="Username" icon="user" placeholder="Choose a username" />
            <TextField label="Password" icon="lock" type="password" placeholder="At least 8 characters"
              end={<Icon name="eye" size={20} stroke={1.7} color="var(--color-muted)" />} />
          </div>
        )}
      <Button className="mt-[16px]" onClick={() => go(mode === 'phone' ? 'NewCode' : 'NewStage')}>Sign up</Button>
      <p className="m-0 mt-[20.5px] flex justify-center gap-[8px] t-label">
        <bdi>Already have an account?</bdi>
        <LinkButton onClick={() => go(mode === 'phone' ? 'Login' : 'LoginUsername')}>Log in</LinkButton>
      </p>
      <div className="mt-[14px]"><Divider label="or" /></div>
      <LinkButton className="mx-auto mt-[13.5px] block t-body" onClick={() => go('NewGuest|guest')}>Browse as guest</LinkButton>
    </Screen>
  )
}

// Log in for those who already have an account. Same screen as sign-up, plus Face ID.
export function Login({ go, mode: start = 'phone' }: ScreenProps & { mode?: 'phone' | 'username' }) {
  const [mode, setMode] = useState(start)
  const enter = () => go('NewHomeAll|paid')
  const header = (
    <div className="flex h-[30px] flex-none items-end ps-[24px]">
      <button onClick={() => go('NewPhone')} aria-label="Back" className="-m-[12px] p-[12px]"><Icon name="back" size={18} /></button>
    </div>
  )
  return (
    <Screen header={header} footer={<p className="m-0 text-center t-fine text-muted"><bdi>By continuing you agree to the Terms and Privacy Policy</bdi></p>}>
      <img src="img/logo.webp" alt="Spedia" className="mt-[22px] h-[37px] w-[114px] object-contain" />
      <div className="mt-[18.5px]"><Title sub="Log in to continue learning">Welcome back</Title></div>
      <div className="mt-[14.5px]">
        <Segmented aria-label="Log in with" value={mode} onChange={setMode}
          options={[{ value: 'phone', label: 'Mobile number' }, { value: 'username', label: 'Username' }]} />
      </div>
      {mode === 'phone'
        ? <div className="mt-[15px]"><PhoneField label="Mobile number" placeholder="Enter mobile number" /></div>
        : (
          <div className="mt-[15px] flex flex-col gap-[15px]">
            <TextField label="Username" icon="user" placeholder="Enter username" />
            <TextField label="Password" icon="lock" type="password" placeholder="Enter password"
              end={<Icon name="eye" size={20} stroke={1.7} color="var(--color-muted)" />} />
          </div>
        )}
      <Button className="mt-[16px]" onClick={() => (mode === 'phone' ? go('NewCode') : enter())}>Log in</Button>
      <p className="m-0 mt-[20.5px] text-center text-[13.2px] leading-[17px] text-muted"><bdi>Or sign in with</bdi></p>
      <button onClick={enter} className="mx-auto mt-[9.5px] flex flex-col items-center gap-[8px]">
        <span className="grid size-[64px] place-items-center rounded-full bg-surface text-teal"><Icon name="face" size={30} stroke={1.5} /></span>
        <bdi className="text-[12.2px] leading-[16px]">Face ID</bdi>
      </button>
    </Screen>
  )
}

// 2. Code from the text message. The number can be fixed right here.
export function Code({ go, from }: ScreenProps) {
  const [code] = useState('52')
  const header = (
    <div className="flex h-[30px] flex-none items-end ps-[24px]">
      <button onClick={() => go('@back')} aria-label="Back" className="-m-[12px] p-[12px]"><Icon name="back" size={18} /></button>
    </div>
  )
  return (
    <Screen header={header} footer={<Button onClick={() => go(from === 'Login' ? 'NewHomeAll|paid' : 'NewStage')}>Confirm</Button>}>
      <h1 className="m-0 mt-[47.5px] t-title"><bdi>Enter verification code</bdi></h1>
      <p className="m-0 mt-[8.5px] t-caption text-muted"><bdi>We sent a 4-digit code to +965 55 123 4567</bdi></p>
      <LinkButton className="mt-[8px] block t-caption" onClick={() => go('@back')}>Wrong number?</LinkButton>
      <div className="mt-[19px]"><CodeInput value={code} /></div>
      <p className="m-0 mt-[15px] t-caption text-muted"><bdi>Resend in 0:45</bdi></p>
    </Screen>
  )
}

function Step({ go, step, title, sub, next, children }: ScreenProps & { step: number; title: string; sub: string; next: string; children: React.ReactNode; }) {
  return (
    <Screen header={<StepHeader step={step} of={4} onBack={() => go('@back')} />} footer={<Button onClick={() => go(next)}>Continue</Button>}>
      <div className="mt-[25.5px]"><Title sub={sub}>{title}</Title></div>
      <div role="radiogroup" className="mt-[26.5px] flex flex-col gap-[12px]">{children}</div>
    </Screen>
  )
}

// 3. School stage.
export function Stage({ go }: ScreenProps) {
  const [stage, setStage] = useState(picked.stage)
  const pick = (v: string) => { setStage(v); picked.stage = v; picked.grade = STAGES.find((s) => s.value === v)!.grades.at(-2) ?? 1 }
  return (
    <Step go={go} step={1} title="Choose your stage" sub="So we can show the right subjects" next="NewGrade">
      {STAGES.map((s) => <OptionCard key={s.value} title={s.title} hint={s.hint} on={stage === s.value} onSelect={() => pick(s.value)} />)}
    </Step>
  )
}

// 4. Grade within the stage.
export function Grade({ go }: ScreenProps) {
  const stage = STAGES.find((s) => s.value === picked.stage)!
  const [grade, setGrade] = useState(picked.grade)
  return (
    <Step go={go} step={2} title="Choose your grade" sub={stage.title} next="NewTrack">
      {stage.grades.map((g) => <OptionCard key={g} title={`Grade ${g}`} on={grade === g} onSelect={() => { setGrade(g); picked.grade = g }} />)}
    </Step>
  )
}

// 5. Track, so home shows only the subjects of the student.
export function Track({ go }: ScreenProps) {
  const [track, setTrack] = useState(picked.track)
  const pick = (v: string) => { setTrack(v); picked.track = v }
  return (
    <Step go={go} step={3} title="Choose your track" sub={`Grade ${picked.grade}`} next="NewAccount">
      <OptionCard title="Science" on={track === 'science'} onSelect={() => pick('science')} />
      <OptionCard title="Arts" on={track === 'arts'} onSelect={() => pick('arts')} />
    </Step>
  )
}

// 6. Account, the last step. Nothing asked before is asked again.
export function Account({ go, filled = false }: ScreenProps & { filled?: boolean }) {
  const [name, setName] = useState(filled ? 'Sara' : '')
  const [email, setEmail] = useState(filled ? 'sara@email.com' : '')
  const [gender, setGender] = useState(filled ? 'female' : '')
  const [agree, setAgree] = useState(filled)
  const ready = name.trim() !== '' && agree
  return (
    <Screen header={<StepHeader step={4} of={4} onBack={() => go('@back')} />}
      footer={<Button disabled={!ready} onClick={() => go('NewHome|new')}>Let's go</Button>}>
      <div className="mt-[25.5px]"><Title sub="Last step before your subjects">Create your account</Title></div>
      <div className="mt-[16.5px]"><AvatarPicker label="Add photo (optional)" /></div>
      <div className="mt-[16px] flex flex-col gap-[15px]">
        <TextField label="Name" icon="user" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label="Email" icon="mail" type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div className="flex flex-col gap-[7px]">
          <span className="t-caption text-muted"><bdi>Gender</bdi></span>
          <Segmented aria-label="Gender" value={gender} onChange={setGender}
            options={[{ value: 'female', label: 'Female' }, { value: 'male', label: 'Male' }]} />
        </div>
      </div>
      <div className="mt-[24px]">
        <Checkbox on={agree} onChange={setAgree}>I agree to the Terms &amp; Conditions and Privacy Policy</Checkbox>
      </div>
    </Screen>
  )
}
