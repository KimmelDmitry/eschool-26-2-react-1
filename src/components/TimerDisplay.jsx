export default function TimerDisplay({ seconds }) {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60

  return (
    <div role="timer">
      {String(minutes).padStart(2, '0')}:{String(rest).padStart(2, '0')}
    </div>
  )
}
