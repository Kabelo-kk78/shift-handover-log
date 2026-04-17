import React, { useState } from "react";

function ShiftForm() {
  const [formData, setFormData] = useState({
    date: "",
    shiftType: "",
    outgoingSupervisor: "",
    incomingSupervisor: "",
    oreProduced: "",
    wasteMoved: "",
    oreGrade: "",
    fuelConsumed: "",
    equipment: {
      haulTruckA: "",
      haulTruckB: "",
      excavator1: "",
      conveyor: "",
      crusher: "",
    },
    equipmentNotes: {
      haulTruckA: "",
      haulTruckB: "",
      excavator1: "",
      conveyor: "",
      crusher: "",
    },
    incidents: {
      hasIncident: false,
      description: "",
      type: "",
      safetyObservations: "",
    },
    criticalNotes: {
      maintenance: false,
      weather: false,
      blasting: false,
      roadConditions: false,
      generalNotes: "",
    },
    confirmed: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleEquipmentChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      equipment: { ...formData.equipment, [name]: value },
    });
  };

  const handleEquipmentNotesChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      equipmentNotes: { ...formData.equipmentNotes, [name]: value },
    });
  };

  const handleIncidentChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      incidents: {
        ...formData.incidents,
        [name]: type === "checkbox" ? checked : value,
      },
    });
  };

  const handleCriticalNotesChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      criticalNotes: {
        ...formData.criticalNotes,
        [name]: type === "checkbox" ? checked : value,
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Later: send to backend API
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Shift Handover Form</h2>

      {/* Shift Info */}
      <label>Date:</label>
      <input type="date" name="date" onChange={handleChange} />

      <label>Shift Type:</label>
      <select name="shiftType" onChange={handleChange}>
        <option value="">Select</option>
        <option value="Day">Day</option>
        <option value="Night">Night</option>
        <option value="Weekend">Weekend</option>
      </select>

      <label>Outgoing Supervisor:</label>
      <input type="text" name="outgoingSupervisor" onChange={handleChange} />

      <label>Incoming Supervisor:</label>
      <input type="text" name="incomingSupervisor" onChange={handleChange} />

      {/* Equipment Checklist */}
      <h3>Equipment Status</h3>
      {["haulTruckA", "haulTruckB", "excavator1", "conveyor", "crusher"].map((eq) => (
        <div key={eq}>
          <label>{eq.replace(/([A-Z])/g, " $1")}: </label>
          <select name={eq} onChange={handleEquipmentChange}>
            <option value="">Select</option>
            <option value="Operating">Operating</option>
            <option value="Down">Down</option>
            <option value="Limited">Limited</option>
          </select>
          <input
            type="text"
            name={eq}
            placeholder="Notes"
            onChange={handleEquipmentNotesChange}
          />
        </div>
      ))}

      {/* Safety & Incidents */}
      <h3>Safety & Incidents</h3>
      <label>
        <input
          type="checkbox"
          name="hasIncident"
          checked={formData.incidents.hasIncident}
          onChange={handleIncidentChange}
        />
        Any incidents?
      </label>

      {formData.incidents.hasIncident && (
        <>
          <label>Description:</label>
          <textarea name="description" onChange={handleIncidentChange} />

          <label>Type:</label>
          <select name="type" onChange={handleIncidentChange}>
            <option value="">Select</option>
            <option value="LTI">Lost Time Injury</option>
            <option value="First Aid">First Aid</option>
            <option value="Near Miss">Near Miss</option>
            <option value="Environmental">Environmental</option>
          </select>

          <label>Safety Observations:</label>
          <textarea name="safetyObservations" onChange={handleIncidentChange} />
        </>
      )}

      {/* Critical Notes */}
      <h3>Critical Notes for Next Shift</h3>
      <label>
        <input
          type="checkbox"
          name="maintenance"
          checked={formData.criticalNotes.maintenance}
          onChange={handleCriticalNotesChange}
        />
        Maintenance scheduled
      </label>

      <label>
        <input
          type="checkbox"
          name="weather"
          checked={formData.criticalNotes.weather}
          onChange={handleCriticalNotesChange}
        />
        Weather concerns
      </label>

      <label>
        <input
          type="checkbox"
          name="blasting"
          checked={formData.criticalNotes.blasting}
          onChange={handleCriticalNotesChange}
        />
        Blasting planned
      </label>

      <label>
        <input
          type="checkbox"
          name="roadConditions"
          checked={formData.criticalNotes.roadConditions}
          onChange={handleCriticalNotesChange}
        />
        Road conditions
      </label>

      <label>General Notes:</label>
      <textarea
        name="generalNotes"
        value={formData.criticalNotes.generalNotes}
        onChange={handleCriticalNotesChange}
      />

      {/* Confirmation */}
      <label>
        <input type="checkbox" name="confirmed" onChange={handleChange} />
        I confirm all information is accurate
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default ShiftForm;
