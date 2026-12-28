import { useRef, useState } from 'react'
import { filterCards } from '../cards'
import CardList from './CardList'

export default function CardsUncontrolled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  function clearSearch() {
    inputRef.current.value = ''
    setQuery('')
    inputRef.current.focus()
  }

  return (
    <section>
      <h3>Неконтролируемый поиск</h3>
      <div className="search">
        <input ref={inputRef} onChange={e => setQuery(e.target.value)}
          placeholder="Название или описание" aria-label="Неконтролируемый поиск" />
        <button className="secondary" onClick={clearSearch}>Очистить</button>
      </div>
      <CardList cards={filterCards(query)} />
    </section>
  )
}
