
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Resister from './components/Resister'
import Login from './components/Login'
import Create from './components/Create'
import View from './components/View'
import Edit from './components/Edit'
import Home from './components/Home'
import SearchData from './components/SearchData'
import Dashboard from './components/dashboard'
import Abouts from './components/Abouts'
import Help from './components/Help'
function App() {
  return (
    <>
        <BrowserRouter>
        <Navbar/>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/login' element={<Login/>}/>
              <Route path='/about' element={<Abouts/>}/>
              <Route path='/help' element={<Help/>}/>
              <Route path='/dashboard' element={<Dashboard/>}/>
              <Route path='/search' element={<SearchData/>}/>
              <Route path='/resister' element={<Resister/>}/>
              <Route path='/create' element={<Create/>}/>
              <Route path='/view' element={<View/>}/>
              <Route path='/edit' element={<Edit/>}/>
            </Routes>
        </BrowserRouter>  
    </>
  )
}

export default App
