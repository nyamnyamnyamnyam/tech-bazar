import React from 'react'
import { Header } from './Header'
import { Outlet } from 'react-router'

const Layout = () => {
  return (
    <div className='min-h-screen w-full bg-amber-50'>
      <Header />
      <main className='max-w-7xl mx-auto px-4 py-6'>
        <Outlet/>
      </main>
    </div>
  )
}

export default Layout
