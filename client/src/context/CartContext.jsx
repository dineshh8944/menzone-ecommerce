import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const { user } = useAuth();

  // Load cart from backend when user logs in
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get('/api/cart');
      setCartItems(data.items || []);
      setCartTotal(data.total || 0);
      setCartCount(data.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId) => {
    if (!user) return { error: 'Please login to add items to cart' };
    try {
      const { data } = await axios.post('/api/cart/add', { productId, quantity: 1 });
      setCartItems(data.items);
      setCartTotal(data.total);
      setCartCount(data.items.reduce((sum, i) => sum + i.quantity, 0));
      return { success: true };
    } catch (error) {
      return { error: error.response?.data?.message || 'Error adding to cart' };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const { data } = await axios.put('/api/cart/update', { productId, quantity });
      setCartItems(data.items);
      setCartTotal(data.total);
      setCartCount(data.items.reduce((sum, i) => sum + i.quantity, 0));
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await axios.delete(`/api/cart/remove/${productId}`);
      setCartItems(data.items);
      setCartTotal(data.total);
      setCartCount(data.items.reduce((sum, i) => sum + i.quantity, 0));
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete('/api/cart/clear');
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, cartTotal, cartCount, addToCart, updateQuantity, removeFromCart, clearCart, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
