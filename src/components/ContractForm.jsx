import "./ContractForm.css";

const fields = [
  { section: "Employee Information" },
  { label: "Full Name", name: "employeeName", placeholder: "e.g. John Doe" },
  { label: "Employee ID", name: "employeeId", placeholder: "e.g. EMP-2024-001" },
  { label: "Job Title", name: "jobTitle", placeholder: "e.g. Software Engineer" },
  { label: "Department", name: "department", placeholder: "e.g. Engineering" },
  { section: "Contract Terms" },
  { label: "Start Date", name: "startDate", type: "date" },
  { label: "Monthly Salary (DZD)", name: "salary", placeholder: "e.g. 150,000" },
  { label: "Work Hours / Week", name: "workHours", placeholder: "e.g. 40" },
  { label: "Probation Period (months)", name: "probationPeriod", placeholder: "e.g. 3" },
  { label: "Vacation Days / Year", name: "vacationDays", placeholder: "e.g. 30" },
  { section: "Employer Information" },
  { label: "Employer Name", name: "employerName", placeholder: "e.g. Jane Smith" },
  { label: "Company Name", name: "companyName", placeholder: "e.g. Tech Corp DZ" },
  { label: "Company Address", name: "companyAddress", placeholder: "e.g. 12 Rue Didouche, Algiers" },
  { label: "Contract Date", name: "contractDate", type: "date" },
];

export default function ContractForm({ formData, onChange }) {
  return (
    <form className="contract-form" onSubmit={(e) => e.preventDefault()}>
      {fields.map((field, i) => {
        if (field.section) {
          return (
            <div key={i} className="form-section-title">
              <span>{field.section}</span>
            </div>
          );
        }
        return (
          <div key={field.name} className="form-group">
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              placeholder={field.placeholder || ""}
              value={formData[field.name]}
              onChange={onChange}
              autoComplete="off"
            />
          </div>
        );
      })}
    </form>
  );
}
