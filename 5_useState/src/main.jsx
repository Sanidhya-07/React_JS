import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
// import Counter from "./component/counter";
// import Friends from "./component/Friends";
// import Movie from "./component/movie";
// import ArrayOfMovies from "./component/arrayOfMovies";
// import Todo from "./component/todo";
// import Profile from "./component/profile";
// import CopyInput from "./component/copyInput";
import Lifting_state_up from "./component/Lifting_state_up";
// import PopUpContent from "./component/popUpContent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Counter /> */}
    {/* <Friends /> */}
    {/* <Movie /> */}
    {/* <ArrayOfMovies /> */}
    {/* <Todo /> */}
    {/* <Profile /> */}
    {/* <CopyInput /> */}
    <Lifting_state_up />
  </StrictMode>,
);
