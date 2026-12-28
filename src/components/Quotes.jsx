import { useEffect, useState } from 'react'
import CategorySelect from './CategorySelect'
import QuoteCard from './QuoteCard'

export default function Quotes() {
  const [quote, setQuote] = useState(null)
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('loading')
  const [requestId, setRequestId] = useState(0)
  const [error, setError] = useState('')

  function requestQuote(nextCategory) {
    setStatus('loading')
    setCategory(nextCategory)
    setRequestId(id => id + 1)
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadQuote() {
      let url = requestId === 0 ? '/api/quoteoftheday' : '/api/randomquotes'
      if (category) url += '?categories=' + encodeURIComponent(category)

      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          const details = await response.json().catch(() => null)
          if (details?.error === 'missing_key') {
            throw new Error('Для цитат добавь API_NINJAS_KEY в .env и перезапусти Vite.')
          }
          throw new Error(`Ошибка сервера (${response.status}). Попробуй ещё раз.`)
        }

        const [result] = await response.json()
        if (!result?.quote) throw new Error('Цитат по этой теме не найдено.')
        if (controller.signal.aborted) return
        setQuote(result)
        setStatus('ready')
      } catch (err) {
        if (controller.signal.aborted || err.name === 'AbortError') return
        setError(err instanceof TypeError ? 'Не удалось подключиться к серверу.' : err.message)
        setStatus('error')
      }
    }

    loadQuote()
    return () => controller.abort()
  }, [category, requestId])

  return (
    <section className="panel quotes" id="quotes">
      <h2>{requestId === 0 ? 'Цитата дня' : 'Цитаты'}</h2>
      <div aria-live="polite">
        {status === 'loading' && <p>Загрузка...</p>}
        {status === 'error' && <p className="error">{error}</p>}
        {status === 'ready' && <QuoteCard quote={quote} />}
      </div>
      <div className="quote-options">
        <CategorySelect value={category} onChange={requestQuote} />
        <button onClick={() => requestQuote('')}>Получить случайную цитату</button>
      </div>
    </section>
  )
}
