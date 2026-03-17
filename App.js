const element = React.createElement("div", { id: "parent" }, [
  React.createElement("h1", { id: "child1" }, "Hello World from React"),
  React.createElement("h2", { id: "child2" }, "Namaste React"),
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);
