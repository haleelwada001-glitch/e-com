import ProductCard from "../components/ProductCard";

import bed from "../assets/bed.png";
import chair from "../assets/chair.png";
import desk from "../assets/desk.png";
import drawer from "../assets/drawer.png";

function Furniture() {

    return (
        <main className="section">

            <h1>
                Furniture
            </h1>

            <p>
                Furniture for your home.
            </p>

            <div className="product-grid">

                <ProductCard
                    id={5}
                    name="Bed"
                    price={85000}
                    image={bed}
                />

                <ProductCard
                    id={6}
                    name="Chair"
                    price={30000}
                    image={chair}
                />

                <ProductCard
                    id={7}
                    name="Study Desk"
                    price={60000}
                    image={desk}
                />

                <ProductCard
                    id={8}
                    name="Drawer"
                    price={45000}
                    image={drawer}
                />

            </div>

        </main>
    );
}

export default Furniture;