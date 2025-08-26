import { useState } from "react";

function App({ defaultColor }) {
  // use the prop as initial color
  const [bgColor, setBgColor] = useState(defaultColor || "white");

  return (
    <div
      className="w-full h-screen duration-300 flex justify-center items-center"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-6 py-4 rounded-xl">
        {/* Buttons to change background */}
        <button
          onClick={() => setBgColor("red")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-white"
          style={{ backgroundColor: "red" }}
        >
          Red
        </button>

        <button
          onClick={() => setBgColor("green")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-white"
          style={{ backgroundColor: "green" }}
        >
          Green
        </button>

        <button
          onClick={() => setBgColor("blue")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-white"
          style={{ backgroundColor: "blue" }}
        >
          Blue
        </button>

        <button
          onClick={() => setBgColor("grey")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-black"
          style={{ backgroundColor: "grey" }}
        >
          Grey
        </button>

        <button
          onClick={() => setBgColor("burlywood")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-black"
          style={{ backgroundColor: "burlywood" }}
        >
          Burlywood
        </button>

        <button
          onClick={() => setBgColor(defaultColor || "white")}
          className="outline-none px-4 py-2 rounded-full shadow-md text-black border"
          style={{ backgroundColor: "white" }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
