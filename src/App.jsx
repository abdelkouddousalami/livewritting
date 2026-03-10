import { useState } from "react";
import ContractForm from "./components/ContractForm";
import ContractPreview from "./components/ContractPreview";
import "./App.css";

const initialData = {
  employeeName: "",
  employeeId: "",
  jobTitle: "",
  department: "",
  startDate: "",
  salary: "",
  workHours: "",
  employerName: "",
  companyName: "",
  companyAddress: "",
  contractDate: "",
  probationPeriod: "",
  vacationDays: "",
};

export default function App() {
  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-inner">
          <span className="header-rule" />
          <h1>Contract Generator</h1>
          <span className="header-rule" />
        </div>
        <p>Complete the form — your contract updates in real time</p>
      </header>
      <div className="split-layout">
        <div className="panel panel-form">
          <div className="panel-title">
            <h2>Details</h2>
          </div>
          <div className="panel-scroll">
            <ContractForm formData={formData} onChange={handleChange} />
          </div>
        </div>
        <div className="divider" />
        <div className="panel panel-preview">
          <div className="panel-title">
            <h2>Preview</h2>
          </div>
          <div className="panel-scroll">
            <ContractPreview formData={formData} />
          </div>
        </div>
      </div>
      <footer className="app-footer">
        Crafted by <strong>Meriem Salhi </strong>
      </footer>
    </div>
  );
}
