import React, { useState } from "react";

function Button({ selectedItem, addCartBu }) {
    const [cart, setCart] = useState([])

    const addToCart = (product) => {
        addCartBu((prevItems) => {
            const existingItem = prevItems.find((item) => item.name === product.name);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevItems, { ...product, quantity: 1 }];
            }
        })
    }
    return (
        <>
            <button onClick={(e) => {
                addToCart(selectedItem)
            }

            }>Add to cart</button>
        </>
    );
}

export default Button;