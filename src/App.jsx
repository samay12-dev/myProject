import { useState } from 'react'
import Home from './components/Home'
import Ticket from './components/Ticket'
import { Routes, Route } from "react-router-dom";

function App() {

  const [tickets, setTickets] = useState([])

  return (
    <Routes>
      <Route path="/" element={<Home tickets={tickets} />} />
      <Route path="/Ticket" element={
        <Ticket tickets={tickets} setTickets={setTickets} />
      } />
    </Routes>
  )
}

export default App
