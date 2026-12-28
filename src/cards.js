const cards = [
  { id: 1, title: 'Солнце', description: 'Свет от Солнца идёт до Земли около восьми минут.', color: 'yellow' },
  { id: 2, title: 'Луна', description: 'Каждый год Луна отдаляется от Земли примерно на 3,8 см.', color: 'blue' },
  { id: 3, title: 'Марс', description: 'Красный цвет планете придают оксиды железа.', color: 'peach' },
  { id: 4, title: 'Сатурн', description: 'Кольца состоят в основном из частиц льда.', color: 'lilac' },
  { id: 5, title: 'Земля', description: 'Вода покрывает около 71% поверхности планеты.', color: 'mint' },
  { id: 6, title: 'Венера', description: 'Оборот вокруг своей оси занимает больше времени, чем год.', color: 'pink' },
  { id: 7, title: 'Юпитер', description: 'Самая большая планета Солнечной системы.', color: 'yellow' },
  { id: 8, title: 'Нептун', description: 'Ветер в атмосфере разгоняется до 2 000 км/ч.', color: 'blue' },
]

export function filterCards(query) {
  const search = query.trim().toLowerCase()
  return cards.filter(card =>
    card.title.toLowerCase().includes(search) ||
    card.description.toLowerCase().includes(search)
  )
}
