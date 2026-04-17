import { HandoverProvider } from "./context/HandoverContext";
import ShiftForm from "./components/ShiftForm";
import HandoverHistory from "./components/HandoverHistory";
import Dashboard from "./components/Dashboard";
import PrintView from "./components/PrintView";
import EquipmentTimeline from "./components/EquipmentTimeline";

function App() {
  return (
    <HandoverProvider>
      <div className="App">
        <ShiftForm />
        <hr />
        <HandoverHistory />
        <hr />
        <Dashboard />
        <hr />
        <PrintView handover={null} /> {/* Later: pass selected handover */}
        <hr />
        <EquipmentTimeline />
      </div>
    </HandoverProvider>
  );
}

export default App;
