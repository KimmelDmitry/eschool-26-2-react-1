import { useState } from 'react'
import BookCard from './BookCard'
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSection'
import OrderSummary from './OrderSummary'

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
]

const initialDelivery = { method: 'pickup', point: 'Ленина, 10', address: '', giftWrap: false }

export default function BookOrder() {
  const [books, setBooks] = useState(initialBooks)
  const [delivery, setDelivery] = useState(initialDelivery)
  const [gift, setGift] = useState({ isGift: false, giftNote: '' })
  const [sent, setSent] = useState(false)

  function changeBook(id, patch) {
    setBooks(books.map(book => book.id === id ? { ...book, ...patch } : book))
    setSent(false)
  }

  function changeDelivery(patch) {
    setDelivery({ ...delivery, ...patch })
    setSent(false)
  }

  function changeGift(patch) {
    setGift({ ...gift, ...patch })
    setSent(false)
  }

  function resetOrder() {
    setBooks(initialBooks)
    setDelivery(initialDelivery)
    setGift({ isGift: false, giftNote: '' })
    setSent(false)
  }

  const booksCount = books.reduce((sum, book) => sum + book.qty, 0)
  const booksPrice = books.reduce((sum, book) => {
    const extra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0
    return sum + book.qty * (book.price + extra)
  }, 0)
  const courier = delivery.method === 'courier'
  const total = booksPrice + (courier && delivery.giftWrap ? 100 : 0)

  function submitOrder(event) {
    event.preventDefault()
    if (booksCount > 0) setSent(true)
  }

  return (
    <section id="books">
      <h2>Заказ книг</h2>
      <form onSubmit={submitOrder}>
        <div className="books">
          {books.map(book => (
            <BookCard key={book.id} book={book} onChange={patch => changeBook(book.id, patch)} />
          ))}
        </div>
        <div className="panel order-panel">
          <DeliveryOptions delivery={delivery} onChange={changeDelivery} />
          <GiftSection {...gift} onChange={changeGift} />
          <div className="checkout">
            <OrderSummary booksCount={booksCount} total={total} />
            <button disabled={!booksCount}>Оформить заказ</button>
            <button type="button" className="secondary" onClick={resetOrder}>Сбросить</button>
          </div>
        </div>
        {sent && (
          <div className="receipt" role="status">
            <h3>Заказ оформлен</h3>
            {books.filter(book => book.qty > 0).map(book => (
              <p key={book.id}>
                {book.title} × {book.qty} — {book.type === 'ebook' ? 'электронная' :
                  book.cover === 'hard' ? 'твёрдая обложка' : 'мягкая обложка'}
              </p>
            ))}
            <p>{courier ? 'Курьер, ' + (delivery.address || 'адрес не указан') : 'Самовывоз, ' + delivery.point}</p>
            {courier && delivery.giftWrap && <p>Подарочная упаковка</p>}
            {gift.isGift && <p>Подарок {gift.giftNote}</p>}
            <strong>Итого {total} ₽</strong>
          </div>
        )}
      </form>
    </section>
  )
}
