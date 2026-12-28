import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'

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
    <section className="greeting">
      <Greeting name={name} isChanged={isChanged} />
      <NameChangeButton onNameChange={changeName} />
    </section>
  )
}
