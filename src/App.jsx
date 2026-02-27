import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BooksList from './pages/BooksList'
import Header from './components/Header'
import Footer from './components/Footer'
import BookDetails from './pages/BookDetails'
import BookCreate from './pages/BookCreate'
import BookEdit from './pages/BookEdit'
import BookTypeList from './pages/BookTypeList'
import AuthorList from './pages/AuthorList'
import BookTypeCreate from './pages/BookTypeCreate'
import AuthorCreate from './pages/AuthorCreate'
import Login from './pages/Login'


function App() {
  return (
    <>
    
    <BrowserRouter>

    <Header/>
    
    <Routes>


      <Route path='/' element={<BooksList/>}/>
      <Route path='/book-details/:uuid/' element={<BookDetails/>}/>
      <Route path='/book-edit/:uuid/' element={<BookEdit/>}/>
      <Route path='/book-create/' element={<BookCreate/>}/>
      <Route path='/book-types/' element={<BookTypeList/>}/>
      <Route path='/booktypes-create/' element={<BookTypeCreate/>}/>
      <Route path='/authors/' element={<AuthorList/>}/>
      <Route path='/authors-create/' element={<AuthorCreate/>}/>
      <Route path='/login/' element={<Login/>}/>
      
      
      
    
    </Routes>
    
    <Footer/>

    </BrowserRouter>
    
    </>
  )
}

export default App