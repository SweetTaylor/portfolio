// import React from "react";
// import ReactDOM from "react-dom";
// import "./index.css";
// import App from "./App";
// // import reportWebVitals from "./reportWebVitals";

// ReactDOM.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
//   document.getElementById("root")
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// // reportWebVitals();


import React from "react";
import ReactDOM from "react-dom/client"; // Notice the '/client'
import App from "./App";
import "./index.css"; 

// Create a root.
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the app using the new root.render method
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);