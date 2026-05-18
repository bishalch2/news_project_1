import React, { useState } from "react";
import NavBar from "./Components/NavBar";
import News from "./Components/News";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () => {
  const[content,setContent]=useState("science")
  const[search,setSearch]=useState("")

  return (
    <>
      <BrowserRouter>
        <NavBar setContent={setContent} setSearch={setSearch}  />
        <div className="content flex flex-wrap ">
          <Routes>
            <Route path="/" element={<News content={content} search={search} />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
