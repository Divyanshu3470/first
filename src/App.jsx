
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Kids from './pages/Kids'
import Men from './pages/Men'
import Women from './pages/Women'
import Genz from './pages/Genz'
import Studio from './pages/Studio'
import Beauty from './pages/Beauty'
import Section from './components/section'

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Section/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Men' element={<Men/>}/>
          <Route path='/Women' element={<Women/>}/>
          <Route path='/Kids' element={<Kids/>}/>
          <Route path='/Genz' element={<Genz/>}/>
          <Route path='/Studio' element={<Studio/>}/>
          <Route path='/Beauty' element={<Beauty/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
