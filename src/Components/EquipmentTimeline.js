import React, { useContext } from "react";
import { HandoverContext } from "../context/HandoverContext";

function EquipmentTimeline() {
  const { handovers } = useContext(HandoverContext);

  if (handovers.length === 0) {
    return <h2>No handovers recorded yet</h2>;
  }

  // Define equipment list
  const equipmentList = ["haulTruckA", "haulTruckB", "excavator1", "conveyor", "crusher"];

  // Helper to color‑code status
  const getColor = (status) => {
    if (status === "Operating") return "green";
    if (status === "Limited") return "orange";
    if (status === "Down") return "red";
    return "gray";
  };

  return (
    <div>
      <h2>Equipment Status Timeline</h2>
      {equipmentList.map((eq) => (
        <div key={eq} style={{ marginBottom: "20px" }}>
          <h3>{eq.replace(/([A-Z])/g, " $1")}</h3>
          <div style={{ display: "flex", gap: "10px" }}>
            {handovers.map((handover, index) => (
              <div
                key={index}
                style={{
                  padding: "5px 10px",
                  backgroundColor: getColor(handover.equipment[eq]),
                  color: "white",
                  borderRadius: "5px",
                }}
              >
                {handover.date} — {handover.equipment[eq] || "N/A"}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default EquipmentTimeline;
