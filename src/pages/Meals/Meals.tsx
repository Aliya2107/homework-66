import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosApi from "../../axiosApi";
import type { ApiMeal, Meal } from "../../types";
import Spinner from "../../components/Spinner/Spinner";

const Meals = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMeals = async () => {
    try {
      setLoading(true);

      const response = await axiosApi.get<Record<string, ApiMeal> | null>(
        "/meals.json"
      );

      if (response.data) {
        const mealsFromApi = Object.keys(response.data).map((id) => {
          return {
            id,
            ...response.data![id],
          };
        });

        setMeals(mealsFromApi);
      } else {
        setMeals([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const deleteMeal = async (id: string) => {
    await axiosApi.delete(`/meals/${id}.json`);

    await fetchMeals();
  };

  const totalCalories = meals.reduce((sum, meal) => {
    return sum + meal.calories;
  }, 0);

  return (
    <div className="container mt-4">
      <h1>Calories tracker</h1>

      <div className="d-flex justify-content-between align-items-center my-4">
        <h4>Total calories: {totalCalories} kcal</h4>

        <Link to="/meals/new" className="btn btn-primary">
          Add new meal
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        meals.map((meal) => (
          <div className="card mb-3" key={meal.id}>
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-4">
                  <h5 className="text-secondary">{meal.time}</h5>
                  <p className="mb-0">{meal.description}</p>
                </div>

                <div className="col-4 text-center">
                  <strong>{meal.calories} kcal</strong>
                </div>

                <div className="col-4 text-end">
                  <Link
                    to={`/meals/${meal.id}/edit`}
                    className="btn btn-outline-primary me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-outline-danger"
                    onClick={() => deleteMeal(meal.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Meals;
