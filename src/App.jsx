import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import ProductPage from "./pages/ProductPage";
import NewSeason from "./pages/NewSeason";
import Sports from "./pages/Sports";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Sale from "./pages/Sale";
import MyAccount from "./pages/MyAccount";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/new" element={<NewSeason />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<MyAccount />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;