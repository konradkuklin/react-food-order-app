// import { useEffect, useState } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import ErrorMessage from "./ErrorMessage";

const requestConfig = {};

export default function Meals() {
    // const [loadedMeals, setLoadedMeals] = useState([]);

    // useEffect(() => {
    //     async function fetchMeals() {
    //         const response = await fetch("http://localhost:3000/meals");

    //         if (!response.ok) {
    //             // ...
    //         }
    //         const data = await response.json();

    //         setLoadedMeals(data);
    //     }

    //     fetchMeals();
    // }, []);
    const {
        data: loadedMeals,
        isLoading,
        error,
    } = useHttp("http://localhost:3000/meals", requestConfig, []);

    if (isLoading) {
        return <p className="center"> Fetching meals</p>;
    }

    if (error) {
        return <Error title="failed to fetch" error={error} />;
    }

    return (
        <ul id="meals">
            {loadedMeals.map((meal) => (
                <MealItem meal={meal} key={meal.id}></MealItem>
            ))}
        </ul>
    );
}
