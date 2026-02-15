import React from 'react'
import "./styles/Style.css"
import { Link } from "react-router-dom";
const Ticket = () => {
    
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

    <section  id='nav'>
       <ul id="list">
        <li>            <input type="text" placeholder='What You Are Looking For?' id="input1" />
</li>
        <li><ul id="list12"><li>Halfmoon</li>
        <li>Bell</li>
        <li>Account</li></ul></li>
       </ul>
        <section id='mainSection'>
<h1 id='heading3'>Create Ticket</h1>
<form action="">
    <div><label htmlFor="name">Name</label><br></br>
    <input type='text' placeholder='please enter your name ' id='name'></input></div>

     <div><label htmlFor="problem">problem</label><br></br>
    <input type='text' placeholder='please enter your Problem ' id='problem'></input></div>
   
    
    <div><label htmlFor="urgency" >Urgency:</label><br></br>
    <select name="" id="urgency"><option value="notimp">Not Imp</option>
    <option value="imp">Imp</option>
    <option value="extremlyImp">ExtremlyImp</option></select>
    </div>
 <Link to={"/"}>  <button id='submit'>Submit</button></Link>
</form>
    </section>
    </section>

   
    </div> </>
  )
}

export default Ticket
