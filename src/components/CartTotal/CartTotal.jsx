
function CartTotal({ cartItems }) {
    const totalPrice = cartItems.reduce(
        (total, { price, quantity }) => total + parseFloat(price) * quantity,
        0
    );

    return <div className="cart-total">Total: ${totalPrice.toFixed(2)}</div>;
}

export default CartTotal;
