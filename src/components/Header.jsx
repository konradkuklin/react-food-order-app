import logo from "../assets/logo.jpg";
import CustomButton from "./CustomButton";
import { useContext } from "react";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";

export default function MainHeader() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    function handleShowCart() {
        userProgressCtx.showCart();
    }

    const totalCartItems = cartCtx.items.reduce((totalNumberOfItems, item) => {
        return totalNumberOfItems + item.quantity;
    }, 0);
    return (
        <header id="main-header">
            <div id="title">
                <div id="title">
                    <img src={logo} alt="" />
                    <h1>REACTFOOD</h1>
                </div>
            </div>
            <div>
                <nav>
                    <CustomButton textOnly={true} onClick={handleShowCart}>
                        Cart ({totalCartItems})
                    </CustomButton>
                </nav>
            </div>
        </header>
    );
}
