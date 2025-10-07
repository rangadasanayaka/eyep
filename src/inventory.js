import React, { useState } from "react";

import Button from './components/button';

function Inventory({addTocart}) {

    const initinventory = [
        { name: 'bacon', unitPrice: 10.99, quantity: 10 },
        { name: 'eggs', unitPrice: 3.99, quantity: 10 },
        { name: 'cheese', unitPrice: 6.99, quantity: 10 },
        { name: 'chives', unitPrice: 1.00, quantity: 10 },
        { name: 'wine', unitPrice: 11.99, quantity: 10 },
        { name: 'brandy', unitPrice: 17.55, quantity: 10 },
        { name: 'bananas', unitPrice: 0.69, quantity: 10 },
        { name: 'ham', unitPrice: 2.69, quantity: 10 },
        { name: 'tomatoes', unitPrice: 3.26, quantity: 10 },
        { name: 'tissue', unitPrice: 8.45, quantity: 10 },
    ];

    const [inventory, setInventory] = useState(initinventory)

    
    
    const listItems = inventory.map(inventoryItem =>
        <li>
           {inventoryItem.name} - {inventoryItem.unitPrice} - {inventoryItem.quantity} -
            <Button selectedItem={inventoryItem} addCartBu={addTocart} />
        </li>
    );

    return (
        <>
            <div>
                <ul>
                    {listItems}
                </ul>
            </div>
        </>
    );
}

export default Inventory;