import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import About from './assets/pages/About'
import Vans from './assets/pages/Vans'
import Layout from './assets/components/Layout'
import HostLayout from './assets/components/HostLayout'
import "./server"
import Dashboard from './assets/pages/host/Dashboard'
import Income from './assets/pages/host/income'
import Review from './assets/pages/host/Review'
export default function App() {
  return (
    <>
    <BrowserRouter>
       <Routes>
  
          <Route element={<Layout />}>
            <Route path="/Vans" element={<Vans />}></Route>
            <Route path="/" element={<Home />}/>
            <Route path='/About' element={<About />}/>

            <Route path="host" element={<HostLayout />}>
            <Route index element={<Dashboard />}></Route>
            <Route path="income" element={<Income />}></Route>
            <Route path="review" element={<Review />}></Route>
            </Route>
         </Route>
    
       </Routes>
    </BrowserRouter>
    </> 
  )
}

