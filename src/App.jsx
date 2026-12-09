import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import About from './assets/pages/About'
export default function App() {
  return (
    <>
    <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home />}/>
        <Route path='/About' element={<About />}/>
       </Routes>
    </BrowserRouter>
    </> 
  )
}

