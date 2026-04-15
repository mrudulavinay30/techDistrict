import "./Product.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Product({ item }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="productContainer">
            <Link to={`/product/${item._id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div className="productImageContainer">
                    <img src={item.image} alt="" className="productImage" />
                </div>
            </Link>

            <div className="productInfo">
                <Link to={`/product/${item._id}`} style={{ textDecoration: "none" }}>
                    <p className="productTitle">{item.name}</p>
                </Link>
                <div className="productRating">
                    {Array(Math.round(item.rating || 0))
                        .fill()
                        .map((_, i) => (
                            <p key={i}>⭐</p>
                        ))}
                </div>
                <p className="productPrice">
                    <small>₹</small>
                    <strong>{item.price}</strong>
                </p>
                <button className="productButton" onClick={() => addToCart(item, 1)}>Add to Cart</button>
            </div>
        </div>
    );
}
