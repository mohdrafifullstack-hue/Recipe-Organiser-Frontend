import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import RecipeList from "./pages/Listing";
import AddRecipe from "./pages/AddRecipe";
import RecipeDetail from "./pages/RecipeDetail";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<RecipeList />} />
        <Route path="/listing" element={<RecipeList />} />
        <Route path="/addRecipe" element={<AddRecipe />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
      </Routes>
    </div>
  );
}

export default App;
