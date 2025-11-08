import "./App.css";
import ControlInput from "./components/ControlInput/ControlInput";
import ToggleButton from "./components/ToggleButton/ToggleButton";
import ToDo from "./components/ToDo/ToDo";
import Counter from "./components/Counter/Counter";
function App() {
  return (
    <div className="App">
      <ToggleButton />
      <ControlInput />
      <ToDo />
      <Counter />
    </div>
  );
}

export default App;
