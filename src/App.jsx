
import './App.css'
import Banner from './Banner/Banner'
import Footer from './Footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Nav/Nav'
import PageNotFound from './PageNotFound/PageNotFound'
import Login from './Login/Login'
import Products from './Products/Products'
import ProductDetails from './ProductDetails/ProductDetails'
import Counter from './Counter/Counter'
import Todo from './Todo/Todo'
import ReduxProducts from './ReduxProducts/ReduxProducts'

function App() {

  return (
    <>
      <Navbar />
      <Routes>

        <Route path="/" element={<Banner />} />
        <Route path="/products" element={<Products />} /> 
        <Route path='/products/:id' element={<ProductDetails/>} />
        <Route path='*' element={<PageNotFound/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/counter' element={<Counter/>} />
        <Route path='/todo' element={<Todo/>} />
        <Route path='/reduxproducts' element={<ReduxProducts/>} />
 
      </Routes> 
      <Footer />
      

    </>

  )
}

export default App
