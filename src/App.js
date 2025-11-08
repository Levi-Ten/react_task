import "./App.css";
import ControlInput from "./components/ControlInput/ControlInput";
import ToggleButton from "./components/ToggleButton/ToggleButton";
import ToDo from "./components/ToDo/ToDo";
function App() {
  return (
    <div className="App">
      <ToggleButton />
      <ControlInput />
      <ToDo />
    </div>
  );
}

export default App;
