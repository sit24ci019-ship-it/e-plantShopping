import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import { ShoppingCart } from "lucide-react";

const plants = [
  {
    id: 1,
    name: "Lavender",
    category: "Aromatic Plants",
    price: 299,
    description: "A beautiful aromatic plant with a calming fragrance.",
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600",
  },
  {
    id: 2,
    name: "Rosemary",
    category: "Aromatic Plants",
    price: 249,
    description: "A fragrant herb perfect for your garden and kitchen.",
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=600",
  },
  {
    id: 3,
    name: "Mint",
    category: "Aromatic Plants",
    price: 149,
    description: "Fresh green leaves with a refreshing aroma.",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=600",
  },
  {
    id: 4,
    name: "Aloe Vera",
    category: "Medicinal Plants",
    price: 199,
    description: "A popular medicinal succulent that is easy to maintain.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",
  },
  {
    id: 5,
    name: "Tulsi",
    category: "Medicinal Plants",
    price: 179,
    description: "A traditional medicinal plant for your home garden.",
    image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600",
  },
  {
    id: 6,
    name: "Snake Plant",
    category: "Medicinal Plants",
    price: 349,
    description: "A low-maintenance indoor plant with upright leaves.",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=600",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const categories = ["Aromatic Plants", "Medicinal Plants"];

  return (
    <section className="products-section" id="plants">
      <div className="section-heading">
        <span className="eyebrow">OUR GREEN COLLECTION</span>
        <h2>Find Your Perfect Plant</h2>
        <p>Bring nature home with our carefully selected plants.</p>
      </div>

      {categories.map((category) => (
        <div className="plant-category" key={category}>
          <h3>{category}</h3>

          <div className="product-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />

                  <div className="product-info">
                    <span className="plant-tag">{plant.category}</span>
                    <h4>{plant.name}</h4>
                    <p>{plant.description}</p>

                    <div className="product-bottom">
                      <strong>₹{plant.price}</strong>

                      <button
                        className="add-button"
                        onClick={() => dispatch(addToCart(plant))}
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProductList;