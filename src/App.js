import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Info from "./pages/Info";


//12월3일
function App() {
  // logic
  const [ingredientList, setIngredIentList] = useState([]); // 사용자가 입력할 재료 목록

  // view
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/info" element={<Info 
          sendIngredientList={(data) => setIngredIentList(data)}/>} />
      <Route path="/chat" element={<Chat ingredientList={ingredientList}/>} />
    </Routes>
  );
}

export default App;
