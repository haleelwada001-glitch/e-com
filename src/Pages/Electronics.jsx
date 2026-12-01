import ProductCard from "../components/ProductCard";

import tv from "../assets/tv.png";
import fan from "../assets/fan.png";
import washingMachine from "../assets/washing mashine.png";

function Electronics() {

    return (
        <main className="section">

            <h1>
                Electronics
            </h1>

            <p>
                Electronics and appliances.
            </p>

            <div className="product-grid">

                <ProductCard
                    id={9}
                    name="Television"
                    price={180000}
                    image={tv}
                />

                <ProductCard
                    id={10}
                    name="Electric Fan"
                    price={45000}
                    image={fan}
                />

                <ProductCard
                    id={11}
                    name="Washing Machine"
                    price={220000}
                    image={washingMachine}
                />

            </div>

        </main>
    );
}

export default Electronics;