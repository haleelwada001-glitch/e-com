import { Link } from "react-router-dom";
import useCart from "../useCart";

function Header() {

    const { itemCount } = useCart();
    return (
        <header className="header">

            <h1>Coded Shop</h1>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/clothing">Clothing</Link>
                <Link to="/furniture">Furniture</Link>
                <Link to="/electronics">Electronics</Link>
                <Link to="/equipment">Equipment</Link>
                <Link to="/cart">Cart ({itemCount})</Link>
            </nav>

        </header>
    );
}

export default Header;