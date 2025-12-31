import React, { createContext, useEffect, useState } from 'react';
import { fetchCategories } from '../Service/CategoryService.js';
import { fetchItems } from '../Service/ItemService.js'; 

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
    const [categories, setCategories] = useState([]);
    const [itemsData, setItemsData] = useState([]);
    const [auth, setAuth] = useState({
        token: null,
        role: null
    });

   const [cartItems, setCartItems] = useState([]);

const addtoCart = (item) => {
  const existingItem = cartItems.find(
    (cartItem) => cartItem.name === item.name
  );

  if (existingItem) {
    setCartItems(
      cartItems.map((cartItem) =>
        cartItem.name === item.name
          ? { ...existingItem, quantity: existingItem.quantity + 1 }
          : cartItem
      )
    );
  } else {
    setCartItems([...cartItems, { ...item, quantity: 1 }]);
  }
};

const removeFromCart = (itemId) => {
    setCartItems(
      cartItems.filter(item=> item.itemId !== itemId)
    );


}
const updateQuantity = (itemId, quantity) => {
    setCartItems(
      cartItems.map(item=>item.itemId===itemId ? {...item, quantity: quantity} : item)
    );}

    useEffect(() => {
        async function loaddata() {
            try {
                if(localStorage.getItem("token") && localStorage.getItem("role"))
                {
                    setAuthData(
                        localStorage.getItem("token"),
                    localStorage.getItem("role")
                );
                }
                const response = await fetchCategories();
                const itemResponse = await fetchItems();
                setCategories(response.data);
                setItemsData(itemResponse.data);
            } catch (err) {
                console.error("Error loading initial data:", err);
            }
        }
        loaddata();
    }, []);

    const setAuthData = (token, role) => {
        setAuth({ token, role });
    };

  const contextValue = {
  categories, setCategories,
  auth, setAuthData,
  itemsData, setItemsData,
  cartItems, setCartItems,
  addtoCart,
  removeFromCart,
  updateQuantity
};


    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};
