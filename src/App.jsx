import React from 'react'
import Navbar from './component/Navbar'
import { Outlet } from 'react-router'
import Footer from './component/Footer'

const App = () => {
  return (
    <section className='container mx-auto'>

      <header>
        <Navbar/>
      </header>

      <main className='flex justify-center items-center w-full h-screen'>
        <Outlet/>
      </main>

      <footer className='bg-black text-white justify-center flex py-4'>
        <Footer/>
      </footer>

    </section>
  )
}

export default App