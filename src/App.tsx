import { Route, Routes } from "react-router-dom";
import Meals from './pages/Meals/Meals';
import MealMutation from './pages/MealMutation/MealMutation';
import "./App.css";

const App = () => {
  return (
    <>
      <main>
        <Routes>
        <Route path="/" element={<Meals />} />
        <Route path="/meals/new" element={<MealMutation />} />
        <Route path="/meals/:id/edit" element={<MealMutation />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
