import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./Login";
import Home from "./Home";
import Product from "./Product";
import Cart from "./Cart";
import Signup from "./Signup";

function App() {
  return (
    <Routes>

      {/* First page */}
      <Route path="/" element={<Login />} />

      {/* Other pages */}
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/home" element={<Home />} />
      <Route path="/product" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />

    </Routes>
  );
}

export default App;