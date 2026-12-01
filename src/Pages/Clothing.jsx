import ProductCard from "../components/ProductCard";

import shirt from "../assets/button-up-shirt.png";
import dress from "../assets/dress.png";
import shoes from "../assets/shoes.png";
import hat from "../assets/top hat.png";

function Clothing() {

    return (
        <main className="section">

            <h1>
                Clothing
            </h1>


            <div className="product-grid">

                <ProductCard
                    id={1}
                    name="Button Up Shirt"
                    price={18000}
                    image={shirt}
                />

                <ProductCard
                    id={2}
                    name="Summer Dress"
                    price={25000}
                    image={dress}
                />

                <ProductCard
                    id={3}
                    name="Sneakers"
                    price={32000}
                    image={shoes}
                />

                <ProductCard
                    id={4}
                    name="Top Hat"
                    price={15000}
                    image={hat}
                />

            </div>

        </main>
    );
}

export default Clothing;