import React from "react";
import ReactDOM from "react-dom/client";

// React Create.element = Object = HTML Element(render)
// first we create react element then it will be become an object and then we convert into html with the help of render

// this is the example of writing core react in js  

const heading = React.createElement("h1", { id: "heading" }, "Namaste React!");
console.log(heading);


// root.render will helping us to convert this object into HTML element 

// now this is the example of writing react using jsx 
// JSX => React Create.element => React Element-JS Object => HTML Element(render)
// it is happening with the help of babel , babel reading the code and compiling into react


const jsxheading = <h1 id="heading">"this is the react code using jsx</h1>

console.log(jsxheading);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxheading);
