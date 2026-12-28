import Header from './components/Header'
import Container from './components/Container'
import BookOrder from './components/BookOrder'
import CardsControlled from './components/CardsControlled'
import CardsUncontrolled from './components/CardsUncontrolled'
import Timer from './components/Timer'
import Quotes from './components/Quotes'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Container />
        <BookOrder />
        <h2 id="cards">Карточки о космосе</h2>
        <div className="filters">
          <CardsControlled />
          <CardsUncontrolled />
        </div>
        <div className="widgets">
          <Timer />
          <Quotes />
        </div>
      </main>
    </>
  )
}

export default App
