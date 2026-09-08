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

const Title = () => {
  return <h1 id="heading">"this is the react code using jsx</h1>;
};

// console.log(jsxheading);

// React component
// there are two types of component in react
// 1st class based component (this is the old way to write)
// 2nd function based component (this is the new way to write react)
// what is functional component ?
// It is normal piece of javascript function which returns JSX element

// React Functional component
// it starts with capital letter always

const HeadingComponent = () => {
  return (
    <div id="container">
      <Title />
      <Title></Title>
      {Title()}
      {/*we can call title function with three types inside the component these all are the valid js code */}
      <h1>Namaste React Functional Component </h1>
    </div>
  );
};

console.log(HeadingComponent);

// practice for react components elements and jsx
// this one is basic react code using js

const repair = React.createElement("h2", { id: "repair" }, "My name is react");

// this one is creating jsx using react components

const RealComponent = () => {
  return (
    <div id="real1">
      <h2>heading using component </h2>
    </div>
  );
};

// this one is component inside another component

const InsideElement = () => 
  (<div id="innerelement">
    <h2>I am inner element</h2>
  </div>);
;

const OuterElement = () => 
  <InsideElement/>
  (<div id="outerelement">
    <h1>I am Outer Element</h1>
  </div>);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(repair);
root.render(<RealComponent />);
root.render(<HeadingComponent />);

root.render(<OuterElement/>);
