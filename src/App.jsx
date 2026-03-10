import Cart from "./components/Cart";
import MainHeader from "./components/header";
import Meals from "./components/Meals";
import { CartContextProvider } from "./store/CartContext";
import { UserProgressContextProvider } from "./store/UserProgressContext";
import Checkout from "./components/Checkout";
function App() {
    return (
        <UserProgressContextProvider>
            <CartContextProvider>
                <MainHeader />
                <Meals />
                <Cart></Cart>
                <Checkout />
            </CartContextProvider>
        </UserProgressContextProvider>
    );
}

export default App;
