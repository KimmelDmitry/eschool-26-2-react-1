export default function Greeting({ name, isChanged }) {
  return (
    <h2>{isChanged ? 'Привет, у тебя поменялось имя, теперь ты' : 'Привет,'} {name}!</h2>
  )
}
