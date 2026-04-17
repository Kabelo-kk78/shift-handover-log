import { HandoverProvider } from "./context/HandoverContext";
import ShiftForm from "./components/ShiftForm";
import HandoverHistory from "./components/HandoverHistory";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <HandoverProvider>
      <div className="App">
        <ShiftForm />
        <hr />
        <HandoverHistory />
        <hr />
        <Dashboard />
      </div>
    </HandoverProvider>
  );
}

export default App;
