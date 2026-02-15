import React from 'react';
import "./styles/Style.css";
import { Link } from 'react-router-dom';
import { FaMoon, FaBell, FaUserCircle } from "react-icons/fa";
import { useState } from 'react';

const Home = ({ ticketData, setTicketData }) => {
const initialDummy = [
    { name: 'User1', problem: 'App not working', urgency: 'Not Imp', isDummy: true },
    { name: 'User2', problem: 'Issues on website', urgency: 'Imp', isDummy: true },
  ];
  const [dummyTickets, setDummyTickets] = useState(initialDummy);
  const allTickets = [...dummyTickets, ...(ticketData || [])];
 const handleDelete = (idx) => {
    if (idx < dummyTickets.length) {
      setDummyTickets(prev => prev.filter((_, i) => i !== idx));
    } else {
     const userIdx = idx - dummyTickets.length;
      setTicketData(prev => prev.filter((_, i) => i !== userIdx));
    }
  };

  return (
    <>
      <div>
        <section id='sideBar'>
          <h2 id='heading1'>HelpDesk</h2>
          <ul id='list1'>
            <li>Dashboard</li>
            <li>All Tickets</li>
            <li>Create Ticket</li>
            <li>My Ticket</li>
            <li>Settings</li>
            <li>layout</li>
          </ul>
        </section>
        <main>
          <section id='nav'>
            <ul id="list">
              <li><input type="text" placeholder='What You Are Looking For?' id="input1" /></li>
              <li>
                <ul id="list12">
                  <li><FaMoon size={20} /></li>
                  <li><FaBell size={20} /></li>
                  <li><FaUserCircle size={22} /></li>
                </ul>
              </li>
            </ul>
          </section>
          <section>
            <ul className='box'>
              <li className="box1"><div className='value'> 0</div>
                <div className='value'>Total Tickets</div></li>
<li className="box2"><div className='value'>0</div>
<div className='value'>Open Tickets</div></li>
<li className="box3"><div className='value'>0</div>
<div className='value'>Pending Tickets</div></li>
<li className="box4"><div className='value'>0</div>
<div className='value'> Closed Tickets</div></li>
<li className="box5"><div className='value'>0</div>
<div className='value'>Draft Tickets</div></li>
<li className="box6"></li>
        </ul>
    </section>
    <section className="card2"><h2>All Tickets</h2>
  <Link to={"/Ticket"} id='impbtn1' > <button id='btn1'>+ Add Ticket</button></Link></section>
    <section className="card3">
    <div className="input2">
        <input type="text" id='input2'  placeholder='Search...'/>
    </div>
    <div id='mainCard'>
      <div id="mainSection" className='main'>
     
          {allTickets.length > 0 ? (
            <div className="ticket-display">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Problem</th>
                    <th>Importance</th>
                  </tr>
                </thead>
                <tbody>
                  {allTickets.map((ticket, idx) => (
                    <tr key={idx}>
                      <td className='ticket1'>{ticket.name}</td>
                      <td className='ticket1'>{ticket.problem}</td>
                      <td className='ticket1'>{ticket.urgency}</td>
                      <td>
                        <button onClick={() => handleDelete(idx)} style={{color:'white',background:'red',border:'none',borderRadius:'4px',padding:'4px 10px',cursor:'pointer'}}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
       
      </div>
    </div>
    </section>
</main>
</div>
</>

)
}

export default Home
