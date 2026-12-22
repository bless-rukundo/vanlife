import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import About from './assets/pages/About'
import Vans from './assets/pages/Vans'
import VanDetail from './assets/pages/VanDetail'
import Layout from './assets/components/Layout'
import HostLayout from './assets/pages/host/HostLayout'
import "./server"
import Dashboard from './assets/pages/host/Dashboard'
import Income from './assets/pages/host/Income'
import Review from './assets/pages/host/Review'
import HostVans from './assets/pages/host/HostVans'
import HostVanDetail from './assets/pages/host/HostVanDetails'
import HostVanInfo from './assets/pages/host/HostVanInfo'
import HostVanPricing from './assets/pages/host/HostVanPricing'
import HostVanPhotos from './assets/pages/host/HostVanPhotos'
export default function App() {
  return (
    <>
    <BrowserRouter>
       <Routes>
  
          <Route element={<Layout />}>
            <Route index element={<Home />}/>
            <Route path='/About' element={<About />}/>

            <Route path="vans">
            <Route index element={<Vans />}/>
            <Route path=":id" element={<VanDetail />}/>
            </Route>

            <Route path="host" element={<HostLayout />}>
            <Route index element={<Dashboard />}></Route>
            <Route path="income" element={<Income />}></Route>
            <Route path="vans" element={<HostVans />}></Route>
            <Route path="vans/:id" element={<HostVanDetail />}>
              <Route index element={<HostVanInfo />}></Route>
              <Route path="pricing" element={<HostVanPricing />}></Route>
              <Route path="photos" element={<HostVanPhotos />}></Route>
            </Route>
            <Route path="review" element={<Review />}></Route>
            </Route>
         </Route>
    
       </Routes>
    </BrowserRouter>
    </> 
  )
}

