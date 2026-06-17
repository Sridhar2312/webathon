import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    // Load cart from local storage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('campusReuseCart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to local storage whenever it changes
    useEffect(() => {
        localStorage.setItem('campusReuseCart', JSON.stringify(cart));

        // Calculate total
        const newTotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
        setTotal(newTotal);
    }, [cart]);

    const addToCart = (item) => {
        // Check if item already exists
        if (cart.some(cartItem => cartItem.id === item.id)) {
            return; // Item already in cart
        }
        setCart([...cart, item]);
    };

    const removeFromCart = (itemId) => {
        setCart(cart.filter(item => item.id !== itemId));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, total, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
