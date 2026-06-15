const MealMutation = () => {
  return (
    <div className="container mt-4">
      <h1>Add / edit meal</h1>

      <form>
        <select className="form-select mb-3">
          <option>Breakfast</option>
          <option>Snack</option>
          <option>Lunch</option>
          <option>Dinner</option>
        </select>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Meal description"
        />

        <div className="d-flex align-items-center mb-3">
          <input
            type="number"
            className="form-control me-2"
            placeholder="Calories"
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