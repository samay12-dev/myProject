import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import Ticket from './components/Ticket'
import { Routes, Route } from "react-router-dom";



function App() {
  const [ticketData, setTicketData] = useState([]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home ticketData={ticketData} setTicketData={setTicketData} />} />
        <Route path="/Ticket" element={<Ticket setTicketData={setTicketData} />} />
      </Routes>
    </>
  );
}

export default App
