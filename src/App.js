import logo from './logo.svg';
import './App.css';
import ProductList from "./components/product-list/ProductList"
import { useState, createContext } from 'react';
import Footer from './components/footer/Footer';
import Login from "./components/Login";
import Header from "./components/header/Header";
import { Routes ,Route } from 'react-router-dom';
import ContactUs from './components/screens/Contact';
import Home from './components/screens/Home';
import AboutUs from './components/screens/About';
import NotFound from './components/screens/NotFound';
import ProductDetail from './components/screens/ProductDetail';
import CartView from './components/product-list/CartView';


  function App() {
  

   
return(
 
  <>
 <Header/>
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/Contact" element={<ContactUs/>} />
  <Route path="/About" element={<AboutUs/>}/>
  <Route path="/Login" element={<Login/>} />
  <Route path="/Products" element={<ProductList />}/>
  <Route path="/Products/:ProductId" element={<ProductDetail/>}/>
   <Route path="/Cart" element={<CartView />} />
  <Route path="*" element={<NotFound />}/>
 </Routes>

<Footer/>
  
  </>
                         
  );}
   
export default App;
