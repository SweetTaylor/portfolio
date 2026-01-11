import React from "react";
// Change 'Plane' to 'Circles' (or 'Puff' or 'TailSpin')
import { Circles } from "react-loader-spinner";

function Preloader(props) {
  return (
    <div id={props.load ? "preloader" : "preloader-none"}>
      {/* Use the Circles component here */}
      <Circles
        color="#343e47"
        height={100}
        width={100}
      />
    </div>
  );
}

export default Preloader;