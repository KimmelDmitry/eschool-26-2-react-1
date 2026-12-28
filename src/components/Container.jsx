import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'
import Card from './Card'

const names = ['Дмитрий', 'Анна', 'Алексей', 'Мария', 'Никита', 'Ольга']

function randomName(previousName) {
  const available = names.filter(name => name !== previousName)
  return available[Math.floor(Math.random() * available.length)]
}

export default function Container() {
  const [name, setName] = useState(() => randomName())
  const [isChanged, setIsChanged] = useState(false)

  function changeName() {
    setName(randomName(name))
    setIsChanged(true)
  }

  return (
    <>
      <section className="greeting">
        <Greeting name={name} isChanged={isChanged} />
        <NameChangeButton onNameChange={changeName} />
      </section>
      <section className="cards">
        <Card title="Солнце" description="Звезда в центре нашей системы." color="yellow">Звезда</Card>
        <Card title="Луна" description="Спутник Земли." color="blue" />
        <Card title="Марс" description="Красная планета." color="peach">Планета</Card>
        <Card title="Сатурн" description="Известен своими кольцами." color="lilac" />
        <Card title="Земля" description="Наш дом." color="mint">Третья от Солнца</Card>
        <Card title="Венера" description="Самая жаркая планета." color="pink" />
      </section>
    </>
  )
}
