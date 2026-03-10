import Modal from "./Modal";
import { useContext } from "react";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import CustomButton from "./CustomButton";
import UserProgressContext from "../store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    function handleCloseCart() {
        userProgressCtx.hideCart();
    }

    function handleGoToCheckout() {
        userProgressCtx.showCheckout();
    }

    const cartTotal = cartCtx.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price,
        0,
    );

    return (
        <Modal
            onClose={
                userProgressCtx.progress === "cart" ? handleCloseCart : null
            }
            className="cart"
            open={userProgressCtx.progress === "cart"}
        >
            <h2>Your Cart</h2>
            <ul>
                {cartCtx.items.map((item) => (
                    <CartItem
                        name={item.name}
                        quantity={item.quantity}
                        price={item.price}
                        key={item.id}
                        onIncrease={() => cartCtx.addItem(item)}
                        onDecrease={() => cartCtx.removeItem(item.id)}
                    ></CartItem>
                ))}
            </ul>
            <p className="cart-total">{currencyFormatter.format(cartTotal)}</p>
            <p className="modal-actions">
                <CustomButton textOnly={true} onClick={handleCloseCart}>
                    Close
                </CustomButton>
                {cartCtx.items.length > 0 ? (
                    <CustomButton onClick={handleGoToCheckout}>
                        Checkout
                    </CustomButton>
                ) : null}
            </p>
        </Modal>
    );
}
