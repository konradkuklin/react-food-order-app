import { useContext } from "react";
import { currencyFormatter } from "../util/formatting";
import CustomButton from "./CustomButton";
import CartContext from "../store/CartContext";

export default function MealItem({ meal }) {
    const cartCtx = useContext(CartContext);

    function handleAddMeal() {
        console.log(cartCtx);
        cartCtx.addItem(meal);
    }
    return (
        <li className="meal-item">
            <article>
                <img
                    src={`http://localhost:3000/${meal.image}`}
                    alt={meal.name}
                />
                <div>
                    <h3> {meal.name}</h3>
                </div>
                <p className="meal-item-price">
                    {currencyFormatter.format(meal.price)}
                </p>
                <p className="meal-item-description">{meal.description}</p>
                <div className="meal-item-actions">
                    <CustomButton onClick={handleAddMeal}>
                        Add To cart
                    </CustomButton>
                </div>
            </article>
        </li>
    );
}
