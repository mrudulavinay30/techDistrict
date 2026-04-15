import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";

export const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            const getCart = async () => {
                try {
                    const res = await axios.get("http://localhost:5000/api/cart", {
                        headers: { token: "Bearer " + user.accessToken },
                    });
                    setCart(res.data);
                } catch (err) {
                    console.log(err);
                }
            };
            getCart();
        } else {
            // Load cart from local storage for guest users
            const storedCart = localStorage.getItem('cart');
            if (storedCart) {
                try {
                    setCart(JSON.parse(storedCart));
                } catch (e) {
                    console.error('Failed to parse stored cart', e);
                    setCart([]);
                }
            } else {
                setCart([]);
            }
        }
    }, [user]);

    const addToCart = async (product, quantity) => {
        // Optimistically update local state and persist for guest users
        setCart(prevCart => {
            const newCart = [...prevCart, { product, quantity }];
            if (!user) {
                localStorage.setItem('cart', JSON.stringify(newCart));
            }
            return newCart;
        });

        if (user) {
            try {
                await axios.post(
                    "http://localhost:5000/api/cart",
                    { productId: product._id, quantity },
                    { headers: { token: "Bearer " + user.accessToken } }
                );
            } catch (err) {
                console.log(err);
                // Revert state if API call fails (simplified for now)
            }
        }
    };

    const removeFromCart = async (productId) => {
        // Optimistically update UI
        setCart(prevCart => {
            const newCart = prevCart.filter(item => item.product._id !== productId);
            if (!user) {
                localStorage.setItem('cart', JSON.stringify(newCart));
            }
            return newCart;
        });
        if (user) {
            try {
                await axios.delete(`http://localhost:5000/api/cart/${productId}`, {
                    headers: { token: "Bearer " + user.accessToken }
                });
            } catch (err) {
                console.log(err);
                // Optionally revert UI changes
            }
        }
    };


    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};
