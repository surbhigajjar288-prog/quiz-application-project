import React from 'react'
import  {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Feedback from './pages/Feedback';
import Layout from './component/Layout';
import Questions from './pages/Questions';
import Register from './Authentication/Register';
import Login  from  './Authentication/Login';
const App = () => {
  return (
  <BrowserRouter>
 <Routes>
   <Route path="/" element={<Layout />}>
    <Route index element = {<Home/>}/>
    <Route path = "/about" element = {<About/>}/>
    <Route path = "/contact"  element= {<Contact/>}/>
    <Route path='/faq' element={<FAQ/>}/>
    <Route path='/feedback' element={<Feedback/>}/>
   <Route path="/questions/:id" element={<Questions />} />
   <Route path='/register' element={<Register/>}/>
   <Route  path='/login' element={<Login/>}/>

   </Route>

  
 </Routes>
</BrowserRouter>
  )
}

export default App;
