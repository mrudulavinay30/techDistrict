import { create } from 'zustand';

const saveToLocalStorage = (state) => {
    localStorage.setItem('cart-storage', JSON.stringify(state));
};

const loadFromLocalStorage = () => {
    const stored = localStorage.getItem('cart-storage');
    if (stored) {
        return JSON.parse(stored);
    }
    return {
        cartItems: [],
        shippingAddress: {},
        paymentMethod: 'PayPal',
    };
};

const useCartStore = create((set, get) => ({
    ...loadFromLocalStorage(),
    addToCart: (product, qty) => {
        const items = get().cartItems;
        const existItem = items.find((x) => x._id === product._id);

        let newCartItems;
        if (existItem) {
            newCartItems = items.map((x) =>
                x._id === product._id ? { ...x, qty: x.qty + qty } : x
            );
        } else {
            newCartItems = [...items, { ...product, qty }];
        }

        set({ cartItems: newCartItems });
        saveToLocalStorage({ ...get() });
    },
    removeFromCart: (id) => {
        const newCartItems = get().cartItems.filter((x) => x._id !== id);
        set({ cartItems: newCartItems });
        saveToLocalStorage({ ...get() });
    },
    updateQuantity: (id, qty) => {
        const newCartItems = get().cartItems.map((x) =>
            x._id === id ? { ...x, qty } : x
        );
        set({ cartItems: newCartItems });
        saveToLocalStorage({ ...get() });
    },
    clearCart: () => {
        set({ cartItems: [] });
        saveToLocalStorage({ ...get() });
    },
    saveShippingAddress: (data) => {
        set({ shippingAddress: data });
        saveToLocalStorage({ ...get() });
    },
    savePaymentMethod: (data) => {
        set({ paymentMethod: data });
        saveToLocalStorage({ ...get() });
    },
}));

export default useCartStore;
