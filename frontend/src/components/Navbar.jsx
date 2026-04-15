import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { FaSearch, FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
    const { user, dispatch } = useContext(AuthContext);
    const { cart } = useContext(CartContext);

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
    };

    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (query) {
            navigate(`/?search=${query}`);
        } else {
            navigate("/");
        }
    };

    const handleKey = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="navbarContainer">
            <div className="navbarLeft">
                <Link to="/" style={{ textDecoration: "none" }}>
                    <span className="logo">SHOP APP</span>
                </Link>
            </div>
            <div className="navbarCenter">
                <div className="searchbar">
                    <input
                        type="text"
                        className="searchInput"
                        placeholder="Search Shop App"
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKey}
                    />
                    <div className="searchIconContainer" onClick={handleSearch}>
                        <FaSearch style={{ fontSize: 18, color: "#131921" }} />
                    </div>
                </div>
            </div>
            <div className="navbarRight">
                <div className="navbarLinks">
                    <Link to={!user && "/login"} className="navbarLink">
                        <div onClick={user ? handleLogout : null}>
                            <span className="navOptionLineOne">Hello, {user ? user.username : "Guest"}</span>
                            <span className="navOptionLineTwo">{user ? "Sign Out" : "Sign In"}</span>
                        </div>
                    </Link>

                    <Link to="/" className="navbarLink">
                        <span className="navOptionLineOne">Returns</span>
                        <span className="navOptionLineTwo">& Orders</span>
                    </Link>

                    <Link to="/cart" className="navbarLink">
                        <div style={{ display: "flex", alignItems: "center" }}>
                            <FaShoppingCart style={{ fontSize: 24 }} />
                            <span className="navOptionLineTwo basketCount">{cart.length}</span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
