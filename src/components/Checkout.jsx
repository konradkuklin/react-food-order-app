import Modal from "./Modal";
import { useContext } from "react";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import Input from "./Input";
import CustomButton from "./CustomButton";
import UserProgressContext from "../store/UserProgressContext";
import useHttp from "../hooks/useHttp";
import ErrorMessage from "./ErrorMessage";

const requestConfig = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
};

export default function Checkout() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const {
        data,
        isLoading: isSending,
        error,
        sendRequest,
        clearData,
    } = useHttp("http://localhost:3000/orders", requestConfig);

    function handleCloseModal() {
        userProgressCtx.hideCheckout();
    }

    function handleFinish() {
        userProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    }

    function handleSubmit(e) {
        e.preventDefault();

        const fd = new FormData(e.target);
        const customerData = Object.fromEntries(fd.entries());

        sendRequest(
            JSON.stringify({
                order: {
                    items: cartCtx.items,
                    customer: customerData,
                },
            }),
        );

        // fetch("http://localhost:3000/orders", {
        //     method: "POST",
        //     headers: { "Content-Type": "application/json" },
        // body: JSON.stringify({
        //     order: { items: cartCtx.items, customer: customerData },
        //     }),
        // });
    }

    const cartTotal = cartCtx.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price,
        0,
    );

    let actions = (
        <>
            <CustomButton
                type="button"
                textOnly={true}
                onClick={handleCloseModal}
            >
                Close
            </CustomButton>
            <CustomButton> Submit the order </CustomButton>
        </>
    );

    if (isSending) {
        actions = <span>Sending order</span>;
    }

    if (data && !error) {
        return (
            <Modal
                open={userProgressCtx.progress === "checkout"}
                onClose={handleFinish}
            >
                <h2>success, order submitted</h2>
                <CustomButton onClick={handleFinish}>OK</CustomButton>
            </Modal>
        );
    }

    return (
        <Modal
            open={userProgressCtx.progress === "checkout"}
            onClose={handleFinish}
        >
            <form onSubmit={handleSubmit}>
                <h2>Chcekout</h2>
                <p>Total Amount: {currencyFormatter.format(cartTotal)} </p>
                <Input label="Full Name" type="text" id="name" />
                <Input label="Email address" type="email" id="email" />
                <Input label="Street" type="text" id="street" />
                <div className="control-row">
                    <Input label="Postal Code" type="text" id="postal-code" />
                    <Input label="City" type="text" id="city" />
                </div>
                <p className="modal-actions">{actions}</p>
            </form>
        </Modal>
    );
}
