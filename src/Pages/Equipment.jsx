import ProductCard from "../components/ProductCard";

import equipment from "../assets/equipment icon.png";

function Equipment() {

    return (
        <main className="section">

            <h1>
                Equipment
            </h1>

            <p>
                Useful equipment and tools.
            </p>

            <div className="product-grid">

                <ProductCard
                    id={12}
                    name="General Equipment"
                    price={50000}
                    image={equipment}
                />

            </div>

        </main>
    );
}

export default Equipment;