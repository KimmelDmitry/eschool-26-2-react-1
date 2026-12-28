import { useEffect, useState } from 'react'
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'

export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  function reset() {
    setIsRunning(false)
    setSeconds(0)
  }

  return (
    <section className="panel timer" id="timer">
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={() => setIsRunning(!isRunning)}
        onBack={() => setSeconds(s => Math.max(0, s - 5))}
        onForward={() => setSeconds(s => s + 5)}
        onReset={reset}
      />
    </section>
  )
}
