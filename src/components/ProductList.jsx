
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plants = [
  {
    id: 1,
    name: "Lavender",
    category: "Aromatic Plants",
    price: 299,
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec",
    description: "A fragrant plant known for its calming aroma."
  },
  {
    id: 2,
    name: "Rosemary",
    category: "Aromatic Plants",
    price: 249,
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662",
    description: "An aromatic herb used in cooking."
  },
  {
    id: 3,
    name: "Mint",
    category: "Aromatic Plants",
    price: 149,
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1",
    description: "A refreshing herb with a pleasant fragrance."
  },
  {
    id: 4,
    name: "Basil",
    category: "Aromatic Plants",
    price: 179,
    image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733",
    description: "A popular aromatic herb for home gardens."
  },
  {
    id: 5,
    name: "Lemongrass",
    category: "Aromatic Plants",
    price: 199,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d",
    description: "A tropical herb with a fresh citrus scent."
  },
  {
    id: 6,
    name: "Thyme",
    category: "Aromatic Plants",
    price: 189,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    description: "A fragrant herb used in many recipes."
  },
  {
    id: 7,
    name: "Aloe Vera",
    category: "Medicinal Plants",
    price: 199,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09",
    description: "A succulent commonly grown at home."
  },
  {
    id: 8,
    name: "Tulsi",
    category: "Medicinal Plants",
    price: 179,
    image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e",
    description: "A traditional medicinal herb."
  },
  {
    id: 9,
    name: "Neem",
    category: "Medicinal Plants",
    price: 249,
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
    description: "A traditional plant valued for its uses."
  },
  {
    id: 10,
    name: "Ashwagandha",
    category: "Medicinal Plants",
    price: 299,
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735",
    description: "A traditional herb used in Ayurveda."
  },
  {
    id: 11,
    name: "Giloy",
    category: "Medicinal Plants",
    price: 229,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
    description: "A climbing plant used in traditional practices."
  },
  {
    id: 12,
    name: "Brahmi",
    category: "Medicinal Plants",
    price: 189,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411",
    description: "A small herb traditionally grown for its uses."
  },
  {
    id: 13,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 349,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
    description: "A hardy indoor plant with upright leaves."
  },
  {
    id: 14,
    name: "Money Plant",
    category: "Indoor Plants",
    price: 199,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b",
    description: "A popular trailing plant for indoor spaces."
  },
  {
    id: 15,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 399,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
    description: "An elegant indoor plant with green foliage."
  },
  {
    id: 16,
    name: "Areca Palm",
    category: "Indoor Plants",
    price: 499,
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc",
    description: "A tropical palm suitable for indoor decoration."
  },
  {
    id: 17,
    name: "Spider Plant",
    category: "Indoor Plants",
    price: 249,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09",
    description: "An easy-care plant with arching leaves."
  },
  {
    id: 18,
    name: "ZZ Plant",
    category: "Indoor Plants",
    price: 399,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    description: "A low-maintenance plant for home interiors."
  }
];

export function Navbar({ currentPage, onNavigate }) {
  const cartItems = useSelector((state) => state.cart.items);

  const cartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2 className="logo">Paradise Nursery</h2>

      <div className="nav-links">
        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>

        <button
          className={currentPage === "plants" ? "active" : ""}
          onClick={() => onNavigate("plants")}
        >
          Plants
        </button>

        <button
          className={currentPage === "cart" ? "active" : ""}
          onClick={() => onNavigate("cart")}
        >
          Cart 🛒 ({cartQuantity})
        </button>
      </div>
    </nav>
  );
}

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [addedPlants, setAddedPlants] = useState([]);

  const categories = [
    "Aromatic Plants",
    "Medicinal Plants",
    "Indoor Plants"
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));

    setAddedPlants((previous) => [
      ...previous,
      plant.id
    ]);
  };

  return (
    <div className="product-list-container">
      <h1>Our Plants</h1>

      {categories.map((category) => (
        <section className="plant-category" key={category}>
          <h2>{category}</h2>

          <div className="product-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => {
                const alreadyInCart = cartItems.some(
                  (item) => item.id === plant.id
                );

                const isAdded =
                  addedPlants.includes(plant.id) || alreadyInCart;

                return (
                  <div className="plant-card" key={plant.id}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>{plant.description}</p>

                    <h4>₹{plant.price}</h4>

                    <button
                      className="add-to-cart-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                    >
                      {isAdded ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
