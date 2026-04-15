import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import "./Product.css";

export default function Product() {
    const location = useLocation();
    const id = location.pathname.split("/")[2];
    const [product, setProduct] = useState({});
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const getProduct = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/products/find/" + id);
                setProduct(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        getProduct();
    }, [id]);

    return (
        <div className="productPage">
            <Navbar />
            <div className="productWrapper">
                <div className="imgContainer">
                    <img className="img" src={product.image} alt="" />
                </div>
                <div className="infoContainer">
                    <h1 className="title">{product.name}</h1>
                    <p className="desc">{product.description}</p>
                    <span className="price">₹ {product.price}</span>
                    <div className="filterContainer">
                        {/* Size/Color filters could go here */}
                    </div>
                    <div className="addContainer">
                        <button className="button" onClick={() => addToCart(product, 1)}>ADD TO CART</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
