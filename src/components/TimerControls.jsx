export default function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
  return (
    <div className="controls">
      <button className="secondary" onClick={onBack}>−5 сек</button>
      <button onClick={onToggle}>{isRunning ? 'Стоп' : 'Старт'}</button>
      <button className="secondary" onClick={onForward}>+5 сек</button>
      <button className="secondary" onClick={onReset}>Сброс</button>
    </div>
  )
}
