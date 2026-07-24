import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./HeroSection/Navbar";

import Home from "./HeroSection/Home";
import ShopPage from "./ShopPage/ShopPage";
import Customize from "./CustomizePage/Customize";
import Community from "./CommuntiyPage/Community";
import Contact from "./ContactSection/Contact";
import Footer from "./FooterSection/Footer";
import Login from "./AuthSection/Login";
import Register from "./AuthSection/Register";
import CustomizeOrder from "./CustomizePage/CustomizeOrder";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ShopPage" element={<ShopPage />} />
        <Route path="/Customize" element={<Customize />} />
        <Route path="/customize-order/:slug" element={<CustomizeOrder />} />
        <Route path="/Community" element={<Community />} />
        <Route path="/Contact" element={<Contact /> } />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      
    </>
  );
}

export default App;
