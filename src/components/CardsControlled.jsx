import { useRef, useState } from 'react'
import { filterCards } from '../cards'
import CardList from './CardList'

export default function CardsControlled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  function clearSearch() {
    setQuery('')
    inputRef.current.focus()
  }

  return (
    <section>
      <h3>Контролируемый поиск</h3>
      <div className="search">
        <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Название или описание" aria-label="Контролируемый поиск" />
        <button className="secondary" onClick={clearSearch}>Очистить</button>
      </div>
      <CardList cards={filterCards(query)} />
    </section>
  )
}
