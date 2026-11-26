import { useState } from 'react'
import './App.scss'
import { NavBar } from './components/organism/navbar/navbar'
import { Header } from './components/partials/header/header'
import { Footer } from './components/partials/footer/footer'
import { Main } from './components/organism/main/main'
import { AppRouter } from './router/approuter'

function App() {
  const [ isMenuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <Header 
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setMenuOpen(!isMenuOpen)}
      />
      {isMenuOpen && <NavBar />}
      <Main>
        <AppRouter />
      </Main>
      <hr />
      <Footer />
    </>
  )
}

export default App
