import './App.css';
import Navbar from './components/navbar/Navbar';
import {BrowserRouter, Routes,Route} from 'react-router-dom';
import Shopcategories from './pages/Shopcategories';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSign from './pages/Loginsign';
import Footer from './components/Footer/Footer';
import men_banner from './components/Assets/banner_mens.png';
import women_banner from './components/Assets/banner_women.png';
import kids_banner from './components/Assets/banner_kids.png';

function App() {
  return (
    <div >
      <BrowserRouter>
     <Navbar></Navbar>
     <Routes>
      <Route path='/' element={<Shop/>}/>
      <Route path='/mens' element={<Shopcategories banner={men_banner}category="men"/>}/>
      <Route path='/womens' element={<Shopcategories banner={women_banner}category="women"/>}/>
      <Route path='/kids' element={<Shopcategories banner={kids_banner} category="kid"/>}/>
      <Route path='/product' element={<Product/>}>
      <Route path=':productId' element={<Product/>}></Route>
      </Route>
      
      <Route path='/cart' element={<Cart/>}></Route>
      <Route path='/login' element={<LoginSign/>}></Route>

     </Routes>
     </BrowserRouter>
     <Footer />
    </div>
  );
}

export default App;
