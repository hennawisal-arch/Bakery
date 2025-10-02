import React, { useEffect, useState } from "react";
import "./App.css";

function Menu() {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [cart, setCart] = useState([]); // 🛒 Cart state
    const [shrink, setShrink] = useState(false); // ✅ track scroll



    const categoryIcons = {
        All: "🌟",
        Pastries: "🥐",
        Cakes: "🍰",
        Breads: "🍞",
        Beverages: "☕",
        Desserts: "🍮",
        Breakfast: "🥞",
        Sandwiches: "🥪",
    };

    useEffect(() => {
        fetch("/menu.json")
            .then((res) => res.json())
            .then((data) => {
                setItems(data);
                setCategories(["All", ...new Set(data.map((item) => item.category))]);
            });
    }, []);

    // ✅ Add item to cart
    const addToCart = (item) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((cartItem) => cartItem.name === item.name);
            if (existingItem) {
                return prevCart.map((cartItem) =>
                    cartItem.name === item.name
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            } else {
                return [...prevCart, { ...item, quantity: 1 }];
            }
        });
    };

    // ✅ Increase qty
    const increaseQty = (index) => {
        setCart((prevCart) =>
            prevCart.map((item, i) =>
                i === index ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    // ✅ Decrease qty (remove if 0)
    const decreaseQty = (index) => {
        setCart((prevCart) =>
            prevCart
                .map((item, i) =>
                    i === index ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // ✅ Remove item completely
    const removeFromCart = (index) => {
        setCart((prevCart) => prevCart.filter((_, i) => i !== index));
    };

    // ✅ Calculate total
    const getTotal = () => {
        return cart
            .reduce((sum, item) => {
                const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
                return sum + price * item.quantity;
            }, 0)
            .toFixed(2);
    };

    // ✅ Filter by category + search
    const filteredItems = items.filter((item) => {
        const matchCategory =
            selectedCategory === "All" || item.category === selectedCategory;
        const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCategory && matchSearch;
    });

    return (
        <div className="menu">
            <h2>Our Menu</h2>

            {/* Sticky Controls */}
            <div className="menu-controls">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="🔍 Search for a dish..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="category-buttons">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={selectedCategory === cat ? "active" : ""}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {categoryIcons[cat]} {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Grid */}
            <div className="menu-grid">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item, idx) => (
                        <div key={idx} className="menu-item">
                            <img src={item.image} alt={item.name} className="menu-img" />
                            <h3>{item.name}</h3>
                            <p>{item.description}</p>
                            <p className="price">{item.price}</p>
                            <button
                                className="add-to-cart-btn"
                                onClick={() => addToCart(item)}
                            >
                                🛒 Add to Cart
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="no-results">No items found 😢</p>
                )}
            </div>

            {/* Cart Preview */}
            <div className="cart-preview">
                <h3>🛒 Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</h3>
                {cart.length === 0 ? (
                    <p>No items yet</p>
                ) : (
                    <>
                        <ul>
                            {cart.map((c, i) => (
                                <li key={i}>
                                    {c.name} - {c.price} × {c.quantity}
                                    <button className="decrease  " onClick={() => decreaseQty(i)}>-</button>
                                    <button className="increase " onClick={() => increaseQty(i)}>+</button>
                                    <button className="remove" onClick={() => removeFromCart(i)}>❌</button>
                                    
                                </li>
                                
                            ))}
                        </ul>

                        {/* Total */}
                        <div className="cart-total">
                            <strong>Total:</strong> Rs {getTotal()}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Menu;
