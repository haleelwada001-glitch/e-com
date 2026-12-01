import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";

import shirt from "../assets/button-up-shirt.png";
import bed from "../assets/bed.png";
import tv from "../assets/tv.png";
import chair from "../assets/chair.png";

function Home() {

    return (
        <main>

            <section className="hero">

                <div>

                    <h1>
                       Home Page
                    </h1>

                </div>

            </section>


            <section className="section">

                <h2>
                    Shop Selections
                </h2>

                <div className="category-buttons">

                    <Link to="/clothing">
                         Clothing
                    </Link>

                    <Link to="/furniture">
                         Furniture
                    </Link>

                    <Link to="/electronics">
                         Electronics
                    </Link>

                    <Link to="/equipment">
                         Equipment
                    </Link>

                </div>

            </section>


            <section className="section">

                <h2>
                    Featured Products
                </h2>

                <div className="product-grid">

                    <ProductCard
                        id={1}
                        name="Button Up Shirt"
                        price={18000}
                        image={shirt}
                    />

                    <ProductCard
                        id={5}
                        name="Bed"
                        price={85000}
                        image={bed}
                    />

                    <ProductCard
                        id={9}
                        name="Television"
                        price={180000}
                        image={tv}
                    />

                    <ProductCard
                        id={6}
                        name="Chair"
                        price={30000}
                        image={chair}
                    />

                </div>

            </section>

        </main>
    );
}

export default Home;