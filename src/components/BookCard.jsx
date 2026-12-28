import { getBookPrice } from '../bookPrice'

export default function BookCard({ book, onChange }) {
  const { title, author, qty, type, cover } = book

  return (
    <article className="panel book">
      <div className="book-info">
        <img src={`/book-${book.id}.svg`} alt="" width="68" height="96" />
        <div>
          <h3>{title}</h3>
          <p>{author}</p>
          <strong>{getBookPrice(book)} ₽</strong>
        </div>
      </div>
      <div className="options">
        <select aria-label={`Формат — ${title}`} value={type}
          onChange={e => onChange({ type: e.target.value, cover: 'soft' })}>
          <option value="paper">Бумажная</option>
          <option value="ebook">Электронная</option>
        </select>
        {type === 'paper' && (
          <select aria-label={`Обложка — ${title}`} value={cover}
            onChange={e => onChange({ cover: e.target.value })}>
            <option value="soft">Мягкая обложка</option>
            <option value="hard">Твёрдая (+200 ₽)</option>
          </select>
        )}
      </div>
      <div className="quantity">
        Количество
        <div>
          <button type="button" aria-label={`Уменьшить — ${title}`}
            disabled={qty === 0} onClick={() => onChange({ qty: qty - 1 })}>−</button>
          <span>{qty}</span>
          <button type="button" aria-label={`Добавить — ${title}`}
            onClick={() => onChange({ qty: qty + 1 })}>+</button>
        </div>
      </div>
    </article>
  )
}
