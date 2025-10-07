function Cart({ cartItem }) {
    console.log(cartItem)

    const listItems = cartItem.map(cartItemList =>
        <li>
            {cartItemList.name} - {cartItemList.unitPrice} - {cartItemList.quantity} - remove button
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

export default Cart;