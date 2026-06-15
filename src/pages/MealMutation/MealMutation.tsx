import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosApi from "../../axiosApi";

const initialState = {
  time: "Breakfast",
  description: "",
  calories: "",
};

const MealMutation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOneMeal = async () => {
      if (id) {
        const response = await axiosApi.get(`/meals/${id}.json`);

        if (response.data) {
          setMeal({
            time: response.data.time,
            description: response.data.description,
            calories: String(response.data.calories),
          });
        }
      }
    };

    fetchOneMeal();
  }, [id]);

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

    setLoading(true);

    if (id) {
      await axiosApi.put(`/meals/${id}.json`, newMeal);
    } else {
      await axiosApi.post("/meals.json", newMeal);
      navigate("/");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h1>{id ? "Edit meal" : "Add meal"}</h1>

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

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
};

export default MealMutation;