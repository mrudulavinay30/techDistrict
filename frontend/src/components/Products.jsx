import { useEffect, useState } from "react";
import Product from "./Product";
import "./Products.css";
import axios from "axios";

export default function Products({ cat, filters, sort, search }) {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        const getProducts = async () => {
            try {
                let url = "http://localhost:5000/api/products";
                if (cat) {
                    url += `?category=${cat}`;
                } else if (search) {
                    url += `?search=${search}`;
                }

                const res = await axios.get(url);
                setProducts(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        getProducts();
    }, [cat, search]);

    useEffect(() => {
        cat &&
            setFilteredProducts(
                products.filter((item) =>
                    Object.entries(filters).every(([key, value]) =>
                        item[key].includes(value)
                    )
                )
            );
    }, [products, cat, filters]);

    useEffect(() => {
        if (sort === "newest") {
            setFilteredProducts((prev) =>
                [...prev].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            );
        } else if (sort === "asc") {
            setFilteredProducts((prev) =>
                [...prev].sort((a, b) => a.price - b.price)
            );
        } else {
            setFilteredProducts((prev) =>
                [...prev].sort((a, b) => b.price - a.price)
            );
        }
    }, [sort]);

    return (
        <div className="productsContainer">
            {cat
                ? filteredProducts.map((item) => <Product item={item} key={item._id} />)
                : products
                    .slice(0, search ? undefined : 8)
                    .map((item) => <Product item={item} key={item._id} />)}
        </div>
    );
}
