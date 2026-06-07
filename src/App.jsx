import {useState} from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Register from './components/Register'
import Login from './components/Login'
import Cart from './components/Cart'

function App() {
    const [view, setView] = useState('home')
  
    return (
    <>
      
      <div className="App">
      <Navbar setView={setView} />

      {view === 'home' && <Home />}
      {view === 'register' && <Register />}
      {view === 'login' && <Login />}
      {view === 'cart' && <Cart />}
      <Footer />
      </div>
    </>
  )
}
export default App
