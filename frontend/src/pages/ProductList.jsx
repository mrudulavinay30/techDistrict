import Navbar from "../components/Navbar";
import Products from "../components/Products";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import "./ProductList.css";

export default function ProductList() {
    const location = useLocation();
    const cat = location.pathname.split("/")[2];
    const [filters, setFilters] = useState({});
    const [sort, setSort] = useState("newest");

    const handleFilters = (e) => {
        const value = e.target.value;
        setFilters({
            ...filters,
            [e.target.name]: value,
        });
    };

    return (
        <div className="productListContainer">
            <Navbar />
            <h1 className="productListTitle">{cat}</h1>
            <div className="filterContainer">
                <div className="filter">
                    <span className="filterText">Filter Products:</span>
                    <select name="color" onChange={handleFilters} className="filterSelect">
                        <option disabled>Color</option>
                        <option>white</option>
                        <option>black</option>
                        <option>red</option>
                        <option>blue</option>
                        <option>yellow</option>
                        <option>green</option>
                    </select>
                    <select name="size" onChange={handleFilters} className="filterSelect">
                        <option disabled>Size</option>
                        <option>XS</option>
                        <option>S</option>
                        <option>M</option>
                        <option>L</option>
                        <option>XL</option>
                    </select>
                </div>
                <div className="filter">
                    <span className="filterText">Sort Products:</span>
                    <select onChange={(e) => setSort(e.target.value)} className="filterSelect">
                        <option value="newest">Newest</option>
                        <option value="asc">Price (asc)</option>
                        <option value="desc">Price (desc)</option>
                    </select>
                </div>
            </div>
            <Products cat={cat} filters={filters} sort={sort} />
        </div>
    );
}
