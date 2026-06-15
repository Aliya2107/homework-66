import { type ChangeEvent, type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosApi from "../../axiosApi";

const initialState = {
  time: "Breakfast",
  description: "",
  calories: "",
};

const MealMutation = () => {
  const [meal, setMeal] = useState(initialState);
  
  const navigate = useNavigate();

  const changeMeal = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setMeal((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const submitForm = async (event: FormEvent) => {
  event.preventDefault();

  const newMeal = {
    ...meal,
    calories: Number(meal.calories),
  };

  await axiosApi.post('/meals.json', newMeal);

  navigate('/');
};

  return (
    <div className="container mt-4">
      <h1>Add meal</h1>

      <form onSubmit={submitForm}>
        <select
          name="time"
          className="form-select mb-3"
          value={meal.time}
          onChange={changeMeal}
        >
          <option value="Breakfast">Breakfast</option>
          <option value="Snack">Snack</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
        </select>

        <input
          type="text"
          name="description"
          className="form-control mb-3"
          placeholder="Meal description"
          value={meal.description}
          onChange={changeMeal}
        />

        <div className="d-flex align-items-center mb-3">
          <input
            type="number"
            name="calories"
            className="form-control me-2"
            placeholder="Calories"
            value={meal.calories}
            onChange={changeMeal}
          />
          <span>kcal</span>
        </div>

        <button className="btn btn-primary" type="submit">
          Save
        </button>
      </form>
    </div>
  );
};

export default MealMutation;
