import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePolls } from '@/lib/api'
import './SpringPollInvite.css'

// Match only the five scheduling polls shown in the e-board's spring survey.
const schedulingQuestion = /^what times are you available on (mondays|tuesdays|wednesdays|thursdays|fridays) next semester\?$/i

export function SpringPollInvite({ userId, tourBusy }: { userId: string; tourBusy: boolean }) {
  const { data: polls } = usePolls()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const sessionKey = `lps-spring-scheduling-invite-v1:${userId}`
  const [dismissed, setDismissed] = useState(() => {
    try { return sessionStorage.getItem(sessionKey) === '1' } catch { return false }
  })
  const pending = polls?.some(p => p.is_open && schedulingQuestion.test(p.question.trim().replace(/\s+/g, ' ')) && !(p.my_choices?.length || p.my_other)) ?? false
  const visible = pending && !dismissed && !tourBusy && pathname !== '/polls'

  useEffect(() => {
    if (visible && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [visible])

  const dismiss = () => {
    try { sessionStorage.setItem(sessionKey, '1') } catch { /* keep dismissal in memory */ }
    setDismissed(true)
  }
  if (!visible) return null
  return (
    <dialog ref={dialog} className="spring-invite" aria-labelledby="spring-invite-title" aria-describedby="spring-invite-description"
      onCancel={e => { e.preventDefault(); dismiss() }}>
      <div className="spring-invite-content">
        <span className="spring-invite-kicker">USJ LPS · Spring semester</span>
        <h2 id="spring-invite-title">Welcome to the spring semester!</h2>
        <p id="spring-invite-description">Help us find meeting times that work for you. Please take a moment to choose when you’re usually available for each weekday.</p>
        <div className="spring-invite-actions">
          <button type="button" className="btn btn-gold" autoFocus onClick={() => { dismiss(); navigate('/polls') }}>Choose my availability</button>
          <button type="button" className="btn btn-ghost" onClick={dismiss}>Maybe later</button>
        </div>
      </div>
    </dialog>
  )
}
