import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './pages/Login'
import Products from './pages/Products'
import Home from './pages/Home'
import Layout from "./components/Layout"

const myRouter=createBrowserRouter([{
  path:'/',
  element:<Layout/>,
  children:[
    {index:true,element:<Home/>},
    {path:'products',element:<Products/>},
    {path:'login',element:<Login/>},
  ]
}])


const App = () => {
  return <RouterProvider router={myRouter} />
}

export default App
