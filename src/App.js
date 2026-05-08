// import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.js'

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import { Link } from 'react-router-dom';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesapayments from './components/Mpesapayments';
import MiniMartChatbot from './components/MiniMartChatbot';
import Navbar from './components/Navbar';


function App() {
  return (
    <BrowserRouter>
      {/* navbar goes here  */}
      <Navbar />
      <header className="App-header">
      <h1>Welcome</h1>
      </header>

      <Routes>
        <Route path='/' element={<Getproduct />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/addproduct' element={<Addproduct />} />
        <Route path='/makepayment' element={<Mpesapayments />} />


      </Routes>
      <MiniMartChatbot />
    </BrowserRouter>
  );
}

export default App;
