import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import About from './assets/pages/About'
import Vans from './assets/pages/Vans'
import Layout from './assets/components/Layout'
import "./server"
export default function App() {
  return (
    <>
    <BrowserRouter>
       <Routes>
  
          <Route element={<Layout />}>
            <Route path="/Vans" element={<Vans />}></Route>
            <Route path="/" element={<Home />}/>
            <Route path='/About' element={<About />}/>
         </Route>
    
       </Routes>
    </BrowserRouter>
    </> 
  )
}

