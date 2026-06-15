import { Link } from "react-router-dom";
import type { Meal } from "../../types";

const meals: Meal[] = [
  {
    id: "1",
    time: "Breakfast",
    description: "Eggs, bread",
    calories: 600,
  },
  {
    id: "2",
    time: "Snack",
    description: "2 apples",
    calories: 100,
  },
  {
    id: "3",
    time: "Lunch",
    description: "Fish soup, salad",
    calories: 200,
  },
];

const Meals = () => {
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

      {meals.map((meal) => (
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

                <button className="btn btn-outline-danger">Delete</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Meals;
