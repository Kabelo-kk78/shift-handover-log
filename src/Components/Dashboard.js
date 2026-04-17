import React, { useContext } from "react";
import { HandoverContext } from "../context/HandoverContext";

function Dashboard() {
  const { handovers } = useContext(HandoverContext);

  // Get the most recent handover
  const lastHandover = handovers[handovers.length - 1];

  if (!lastHandover) {
    return <h2>No handovers recorded yet</h2>;
  }

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Last Handover Summary */}
      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <h3>Last Handover Summary</h3>
        <p>Date: {lastHandover.date}</p>
        <p>Shift: {lastHandover.shiftType}</p>
        <p>Outgoing Supervisor: {lastHandover.outgoingSupervisor}</p>
        <p>Incoming Supervisor: {lastHandover.incomingSupervisor}</p>
      </div>

      {/* Equipment Status Snapshot */}
      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <h3>Equipment Status Snapshot</h3>
        {Object.entries(lastHandover.equipment).map(([eq, status]) => (
          <p key={eq}>
            {eq.replace(/([A-Z])/g, " $1")}: 
            <span style={{
              color: status === "Operating" ? "green" :
                     status === "Limited" ? "orange" : "red"
            }}>
              {status}
            </span>
          </p>
        ))}
      </div>

      {/* Open Issues */}
      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <h3>Open Issues</h3>
        {lastHandover.criticalNotes.maintenance && <p>Maintenance scheduled</p>}
        {lastHandover.criticalNotes.weather && <p>Weather concerns</p>}
        {lastHandover.criticalNotes.blasting && <p>Blasting planned</p>}
        {lastHandover.criticalNotes.roadConditions && <p>Road conditions</p>}
        {lastHandover.criticalNotes.generalNotes && (
          <p>Notes: {lastHandover.criticalNotes.generalNotes}</p>
        )}
      </div>

      {/* Days Without LTI Counter */}
      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <h3>Safety Counter</h3>
        {lastHandover.incidents.type === "LTI" ? (
          <p style={{ color: "red" }}>⚠️ Lost Time Injury reported in last shift</p>
        ) : (
          <p style={{ color: "green" }}>✅ No LTI reported</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
