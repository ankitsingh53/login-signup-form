import { BrowserRouter, Route, Routes } from "react-router-dom"
import { useState, useEffect } from "react"
import Login from "./Login"
import Register from "./Register"
import Home from "./Home"
import NavBar from "./NavBar"
import './App.css'
import axios from "axios"

axios.defaults.withCredentials = true;

const App = () => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


   useEffect(() => {
    const fetchUsers = async () => {
      try {
        const getData = await axios.get("/user/profile");
        setUser(getData.data.user);
        // console.log(getData.data.user)
      } catch (err) {
        setError("Data is not available");
      } finally {
        setLoading(false);
      }
    };
    
      fetchUsers();
  
  }, [user]);

  if (loading) {
    return <p>loading...</p>;
  }

  return (
    <>
    <BrowserRouter>
    <NavBar user={user} setUser={setUser}/>
    <Routes>
      <Route path="/" element={<Home  user={user} setUser={setUser} error={error}/>}/>
      <Route path="/register" element={<Register setUser={setUser}/>}/>
      <Route path="/login" element={<Login setUser={setUser}/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App