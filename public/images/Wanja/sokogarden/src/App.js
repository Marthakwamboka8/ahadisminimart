import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter ,Routes,Route,Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapayment from './components/Mpesapayment';
function App() {
  return (
    <BrowserRouter>
    
    
    <div className="App">
      <header className="App-header">
        <h1 className='text-warning'>Welcome to sokogarden</h1>
        
      </header>
      <nav>
        <Link to="/"   className='btn  btn-info  m-1'>Get products</Link>
        <Link to="/signup"   className='btn  btn-info m-1'>Signup</Link>
        <Link to="/signin"  className='btn  btn-info  m-1'>Signin</Link>
        <Link to="/addproduct"  className='btn btn-info m-1'>Addproduct</Link>
        
      </nav>
      <Routes>
    <Route path='/' element={<Getproducts/>} />
    <Route path='/signup' element={<Signup />} />
    <Route path='/signin' element={<Signin />} />
    <Route path='/addproduct' element={<Addproducts />} />
    <Route path='/makepayment' element={<Mpesapayment />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
