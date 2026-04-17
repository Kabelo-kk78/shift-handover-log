import React, { useContext, useState } from "react";
import { HandoverContext } from "../context/HandoverContext";

function HandoverHistory() {
  const { handovers } = useContext(HandoverContext);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredHandovers = handovers.filter((handover) =>
    handover.outgoingSupervisor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    handover.incomingSupervisor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    handover.date.includes(searchTerm)
  );

  return (
    <div>
      <h2>Handover History</h2>
      <input
        type="text"
        placeholder="Search by date or supervisor"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <table border="1" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Shift</th>
            <th>Outgoing Supervisor</th>
            <th>Incoming Supervisor</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredHandovers.map((handover, index) => (
            <tr key={index}>
              <td>{handover.date}</td>
              <td>{handover.shiftType}</td>
              <td>{handover.outgoingSupervisor}</td>
              <td>{handover.incomingSupervisor}</td>
              <td>
                <button onClick={() => alert(JSON.stringify(handover, null, 2))}>
                  View
                </button>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HandoverHistory;
