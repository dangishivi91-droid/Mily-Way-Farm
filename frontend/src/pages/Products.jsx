// import "./Products.css";
import { useSearchParams } from "react-router-dom";
import "./Products.css";

const products = [
  { id: 1, name: "Fresh Farm Milk", price: 60 },
  { id: 2, name: "Pure Cow Ghee", price: 550 },
  { id: 3, name: "Fresh Paneer", price: 180 },
  { id: 4, name: "Creamy Yogurt", price: 80 },
  { id: 5, name: "Farm Butter", price: 120 },
];

function Product() {
  const [searchParams] = useSearchParams();
  const searchTerm = (searchParams.get("search") || "").toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm)
  );

  return (
    <main className="products-page">
      <h1>{searchTerm ? `Results for "${searchTerm}"` : "Our Dairy Products"}</h1>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-info">
                <h2>{product.name}</h2>
                <p>₹{product.price}</p>
              </div>
            </article>
          ))
        ) : (
          <p>No matching products found. Try milk, ghee, paneer, yogurt, or butter.</p>
        )}
      </div>
    </main>
  );
}

export default Product;