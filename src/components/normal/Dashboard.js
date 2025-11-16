import React, { Component } from 'react'
import Nav from '../shared/Nav'
import Sidebar from '../shared/Sidebar'
import { Outlet } from 'react-router-dom'
import ChatBot from "react-chatbotify";

export class Dashboard extends Component {
  render() {
    return (
      <section className='d-flex justify-content-between'>
      <section>
      <Sidebar style={{width:"10%"}}/>
      </section>
      <section style={{width:"88%"}}>
        <Nav/>
      
      <Outlet></Outlet>
     <ChatBot/>
      </section>
       </section>
    )
  }
}

export default Dashboard