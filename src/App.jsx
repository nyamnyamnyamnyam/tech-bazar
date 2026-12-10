import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './pages/Login'
import Products from './pages/Products'
import Home from './pages/Home'
import Layout from "./components/Layout"
import AddProduct from './pages/AddProduct'
import UserProfile from './pages/UserProfile'

const myRouter=createBrowserRouter([{
  path:'/',
  element:<Layout/>,
  children:[
    {index:true,element:<Home/>},
    {path:'products',element:<Products/>},
    {path:'login',element:<Login/>},
    {path: 'add-product', element: <AddProduct/>},
    {path: 'profile', element: <UserProfile/>}
  ]
}])


const App = () => {
  return <RouterProvider router={myRouter} />
}

export default App
