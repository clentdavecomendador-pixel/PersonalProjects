import { useState } from 'react'
import './App.scss'
import { NavBar } from './components/molecules/navbar/navbar'
import { Header } from './components/partials/header/header'
import { Footer } from './components/partials/footer/footer'

function App() {
  const [ isMenuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <Header 
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setMenuOpen(!isMenuOpen)}
      />
      {isMenuOpen && <NavBar />}

      <hr />
      <Footer />
    </>
  )
}

export default App
