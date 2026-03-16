import "./App.css";
import Navbar from "./assets/Component/Nav/Navbar";
import FoodSection from "./assets/Component/FoodSection/FoodSection";
import { Suspense } from "react";

const foodDataRes = fetch(
  "https://www.themealdb.com/api/json/v1/1/search.php?f=a",
).then((res) => res.json());

function App() {
  return (
    <>
      <div>
        <Navbar></Navbar>
        <Suspense fallback="loading.....">
          <FoodSection foodDataRes={foodDataRes}> </FoodSection>
        </Suspense>
      </div>
    </> 
  );
}

export default App;




// echo "# meal-hub" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Rafiul-goni-rayhan/meal-hub.git
// git push -u origin main