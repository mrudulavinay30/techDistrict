import Navbar from "../components/Navbar";
import { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Admin() {
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: 0,
        category: "",
        image: "",
        stock: 0,
    });
    const { user } = useContext(AuthContext);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/products", product, {
                headers: { token: "Bearer " + user.accessToken },
            });
            alert("Product created successfully!");
        } catch (err) {
            console.log(err);
            alert("Error creating product");
        }
    };

    return (
        <div>
            <Navbar />
            <div style={{ padding: 20 }}>
                <h1>Admin Dashboard</h1>
                <h2>Add New Product</h2>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", maxWidth: 400 }}>
                    <input
                        name="name"
                        placeholder="Name"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <input
                        name="description"
                        placeholder="Description"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <input
                        name="price"
                        type="number"
                        placeholder="Price"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <input
                        name="category"
                        placeholder="Category"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <input
                        name="image"
                        placeholder="Image URL"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <input
                        name="stock"
                        type="number"
                        placeholder="Stock"
                        onChange={handleChange}
                        style={{ margin: 10, padding: 10 }}
                    />
                    <button type="submit" style={{ margin: 10, padding: 10, cursor: "pointer" }}>
                        Create Product
                    </button>
                </form>
            </div>
        </div>
    );
}
