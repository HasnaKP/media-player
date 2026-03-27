
import './App.css'
import './bootstrap.min.css'
import Landing from './pages/Landing'
import History from './pages/History'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {


  return (
    <>
    {/* Header */}
    <Header/>
     {/* path for landing ,home , history */}
     <Routes>
      <Route path='/' element={<Landing/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/history' element={<History/>}/>
     </Routes>


     {/* Footer */}

     <Footer/>
    </>
  )
}

export default App
