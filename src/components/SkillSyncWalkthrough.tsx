import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  Database, Handshake, MessageSquare, Radio, Search, Sparkles, Users,
} from 'lucide-react'

const flows = [
  {
    label: 'Match',
    steps: [
      { label: 'Browse developer profiles', system: 'React', icon: Search },
      { label: 'Record two-way interest', system: 'MongoDB', icon: Users },
      { label: 'Accept a connection', system: 'Express', icon: Handshake },
    ],
    note: 'A mutual match lets developers send an invite. Accepting it opens a private conversation.',
  },
  {
    label: 'Chat',
    steps: [
      { label: 'Send a message', system: 'React', icon: MessageSquare },
      { label: 'Save to the conversation', system: 'MongoDB', icon: Database },
      { label: 'Broadcast to the private room', system: 'Socket.IO', icon: Radio },
    ],
    note: 'I save messages before broadcasting them so a reconnecting client can retrieve the conversation from storage.',
  },
  {
    label: 'Ask AI',
    steps: [
      { label: 'Mention @ai in chat', system: 'Socket.IO', icon: MessageSquare },
      { label: 'Retrieve recent messages', system: 'MongoDB', icon: Database },
      { label: 'Answer in the conversation', system: 'Gemini', icon: Sparkles },
    ],
    note: 'Gemini receives recent messages in chronological order so it can answer follow-up questions in context.',
  },
]

export default function SkillSyncWalkthrough() {
  const [active, setActive] = useState(1)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const flow = flows[active]

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const offsets = { ArrowLeft: -1, ArrowRight: 1 }
    let next: number

    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        next = (active + offsets[event.key] + flows.length) % flows.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = flows.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="walkthrough">
      <div className="flow-tabs" role="tablist" aria-label="SkillSync workflows">
        {flows.map(({ label }, index) => (
          <button
            key={label}
            ref={element => { tabs.current[index] = element }}
            type="button"
            role="tab"
            id={`flow-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`flow-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={handleKey}
          >
            {label}
          </button>
        ))}
      </div>
      {flows.map(({ label }, index) => (
        <div
          key={label}
          className="flow-panel"
          id={`flow-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`flow-tab-${index}`}
          tabIndex={0}
          hidden={active !== index}
        >
          {active === index && (
            <>
              <ol className="flow-steps">
                {flow.steps.map(({ label: stepLabel, system, icon: Icon }) => (
                  <li key={stepLabel}>
                    <span className="flow-node"><Icon size={15} aria-hidden="true" /></span>
                    <span className="flow-step-label">{stepLabel}</span>
                    <span className="flow-system">{system}</span>
                  </li>
                ))}
              </ol>
              <p className="flow-note">{flow.note}</p>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

