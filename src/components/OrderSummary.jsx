export default function OrderSummary({ booksCount, total }) {
  return (
    <div className="summary" aria-live="polite">
      <span>Книг в заказе: {booksCount}</span>
      <strong>{total} ₽</strong>
    </div>
  )
}
