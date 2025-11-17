import './App.css'
import 'bootstrap/dist/css/bootstrap.css'  //fixed  
import Headar from './pages/Headar'
import Pricing from './pages/Pricing'
import Support from './pages/Support'
import Enterprise from './pages/Enterprise'
import Features from './pages/Features'
import { BrowserRouter as Router,Routes,Rote } from "react-router-dom";
function App() {


  return (
    <>
    

    <Router>
    <Headar/>
   
    <Routes>
     <Rote index element={<Pricing/>}/>
     <Rote path='features' index element={<Features/>} />
     <Rote path='support' index element={<Support/>} />
    <Rote path='Enterprise' index element={<Enterprise/>} />
    </Routes>
     </Router>
    </>
  )
}

export default App
