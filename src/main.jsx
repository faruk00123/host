import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Dashboard from './component/Dashboard.jsx'
import Login from './component/Login.jsx'
import Blogs from './component/Blogs.jsx'
import Home from './component/Home.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<App/>}>
        <Route index element={<div>Welcome</div>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/home/blogs' element={<Blogs/>}/>
        <Route path='/home/blogs/login/*' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
)
