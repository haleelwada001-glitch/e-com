import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Clothing from "./pages/Clothing";
import Furniture from "./pages/Furniture";
import Electronics from "./pages/Electronics";
import Equipment from "./pages/Equipment";
import Cart from "./Pages/Cart";


function App() {

    return (
        <>
            <Header />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/clothing"
                    element={<Clothing />}
                />

                <Route
                    path="/furniture"
                    element={<Furniture />}
                />

                <Route
                    path="/electronics"
                    element={<Electronics />}
                />

                <Route
                    path="/equipment"
                    element={<Equipment />}
                />

                <Route
                    path="/cart"
                    element={<Cart />}
                />

            </Routes>

            <Footer />
        </>
    );
}

export default App;