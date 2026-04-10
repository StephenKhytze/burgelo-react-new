import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import MenuSummary from './components/MenuSummary'
import Promos from './components/Promos'
import Menu from './components/Menu'
import Order from './components/Order'

const Home = () => {
  return (
    <div>
        <Header />
        <Banner />
        <MenuSummary />
        <Promos />
        <Menu />
        <Order />
    </div>
  )
}

export default Home