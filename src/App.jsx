import { BrowserRouter , Routes , Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import BlogDetail from './pages/BlogDetail'
import AllBlogs from './pages/AllBlogs'
import Footer from './components/Footer'
import AddBlog from './pages/AddBlog'
import EditBlog from './pages/EditBlog'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'

function App() {

  return (
    <>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300 flex flex-col">
              <Header/>
              <main className="flex-grow">
                <Routes>
                  <Route path='/' element = {<Home/>} />
                  <Route path='/add' element = {<AddBlog/>} />
                  <Route path='/blog/:id' element = {<BlogDetail/>} />
                  <Route path='/all-blogs' element = {<AllBlogs/>} />
                  <Route path='/edit/:id' element = {<EditBlog/>} />
                </Routes>
              </main>
              <Footer/>
            </div>
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </>
  )
}

export default App
