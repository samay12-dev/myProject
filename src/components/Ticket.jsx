
import React, { useState } from 'react';
import "./styles/Style.css";
import { useNavigate } from "react-router-dom";

const Ticket = ({ setTicketData }) => {
  const [form, setForm] = useState({ name: '', problem: '', urgency: 'notimp' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTicketData(prev => [...prev, form]);
    setForm({ name: '', problem: '', urgency: 'notimp' });
    navigate('/');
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

        <section id='nav'>
          <ul id="list">
            <li><input type="text" placeholder='What You Are Looking For?' id="input1" /></li>
            <li>
              <ul id="list12">
                <li>Halfmoon</li>
                <li>Bell</li>
                <li>Account</li>
              </ul>
            </li>
          </ul>
          <section id='mainSection'>
            <h1 id='heading3'>Create Ticket</h1>
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name">Name</label><br />
                <input type='text' placeholder='please enter your name ' id='name' value={form.name} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="problem">problem</label><br />
                <input type='text' placeholder='please enter your Problem ' id='problem' value={form.problem} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="urgency">Urgency:</label><br />
                <select id="urgency" value={form.urgency} onChange={handleChange}>
                  <option value="notimp">Not Imp</option>
                  <option value="imp">Imp</option>
                  <option value="extremlyImp">ExtremlyImp</option>
                </select>
              </div>
              <button id='submit' type="submit">Submit</button>
            </form>
          </section>
        </section>
      </div>
    </>
  );
};

export default Ticket;
