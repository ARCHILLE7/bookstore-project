
import './App.css'
import BooksPage from './pages/BooksPage'
import BookEditPage from './pages/BookEditPage'
import BookDetailPage from './pages/BookDetailPage'
import BookCreatePage from './pages/BookCreatePage'
import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './auth/ProtectedRoute'



function App() {
 
 
  return (
   <div className='min-h-screen flex flex-col'>
    <Routes>
        <Route element={<MainLayout/>}>
              <Route path='/' element={<Navigate to="/accueil" replace />} />
              <Route path='/accueil' element={<HomePage/>}/>
              
              <Route path='/products' element={<ProtectedRoute><BooksPage/></ProtectedRoute>}/>
              <Route path='/products/new' element={<ProtectedRoute><BookCreatePage/></ProtectedRoute>}/>
              <Route path='/products/edit/:id' element={<ProtectedRoute><BookEditPage/></ProtectedRoute>}/>
              <Route path='/products/detail/:id' element={<ProtectedRoute><BookDetailPage/></ProtectedRoute>}/>
              <Route path='/about' element={<AboutPage/>}/>
              <Route path='*' element={<NotFoundPage/>}/>
        </Route>
    </Routes>
   </div>
  )
}

export default App




