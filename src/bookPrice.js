export function getBookPrice(book) {
  const hardCover = book.type === 'paper' && book.cover === 'hard'
  return book.price + (hardCover ? 200 : 0)
}
