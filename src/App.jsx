import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import About from './assets/pages/About'
import Vans from './assets/pages/Vans'
import "./server"
export default function App() {
  return (
    <>
    <BrowserRouter>
       <Routes>
        <Route path="/Vans" element={<Vans />}></Route>
        <Route path="/" element={<Home />}/>
        <Route path='/About' element={<About />}/>
       </Routes>
    </BrowserRouter>
    </> 
  )
}

