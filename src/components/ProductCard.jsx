import useCart from "../useCart";

function ProductCard({ id, name, price, image }) {

    const { addToCart } = useCart();

    const product = {
        id: id,
        name: name,
        price: price,
        image: image
    };

    return (
        <div className="product-card">

            <img
                src={image}
                alt={name}
            />

            <div className="product-info">

                <h3>
                    {name}
                </h3>

                <p className="price">
                    ₦{price.toLocaleString()}
                </p>

                <button
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default ProductCard;