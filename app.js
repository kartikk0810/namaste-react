// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "hello world from react",
// );

// console.log(heading); // object return krega

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);

// this is the way how we write html in react  with out using jsx

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "Hi i am the H1 Tag"),
//   ),
// );

// this is the way how we write nested + sibling element with the help of  array

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hi i am an h1 tag"),
    React.createElement("h2", {}, "Hi i am an h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Hi i am an h1 tag"),
    React.createElement("h2", {}, "Hi i am an h2 tag"),
  ]),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
