import { Link } from "react-router-dom";
import useCart from "../useCart";

function Cart() {

    const {
        cart,
        total,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();


    function buyItems() {

        alert(
            "Thank you for your order! 🛍️\n\nThis is only a demo, so no real payment was made."
        );

    }


    if (cart.length === 0) {

        return (
            <main className="section empty-cart">

                <h1>
                    Your cart is empty
                </h1>



                <Link
                    to="/"
                    className="hero-button"
                >
                    Go Shopping
                </Link>

            </main>
        );

    }


    return (
        <main className="section">

            <h1>
                Your Cart
            </h1>

            <div className="cart">

                <div className="cart-items">

                    {cart.map(item => (

                        <div
                            className="cart-item"
                            key={item.id}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div className="cart-info">

                                <h2>
                                    {item.name}
                                </h2>

                                <p>
                                    ₦{item.price.toLocaleString()}
                                </p>


                                <div className="quantity">

                                    <button
                                        onClick={() =>
                                            decreaseQuantity(item.id)
                                        }
                                    >
                                        −
                                    </button>

                                    <span>
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            increaseQuantity(item.id)
                                        }
                                    >
                                        +
                                    </button>

                                </div>


                                <button
                                    className="remove"
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>


                <aside className="cart-summary">

                    <h2>
                        Order Summary
                    </h2>

                    <p>
                        Total:
                    </p>

                    <strong>
                        ₦{total.toLocaleString()}
                    </strong>

                    <button
                        className="buy-button"
                        onClick={buyItems}
                    >
                        Buy Now
                    </button>

                </aside>

            </div>

        </main>
    );
}

export default Cart;