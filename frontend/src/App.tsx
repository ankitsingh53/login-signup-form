import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./Login"
import Register from "./Register"
import Home from "./Home"
import NavBar from "./NavBar"
import './App.css'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App