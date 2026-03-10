import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { downloadPDF } from "../utils/generatePDF";
import SignatureModal from "./SignatureModal";
import { downloadDocx } from "../utils/generateDocx";
import "./ContractPreview.css";

const Field = ({ value, fallback = "_______________" }) => (
  <span className={`contract-field ${value ? "filled" : "empty"}`}>
    {value || fallback}
  </span>
);

export default function ContractPreview({ formData }) {
  const contractRef = useRef(null);
  const downloadRef = useRef(null);
  const btnRef = useRef(null);
  const [showSignModal, setShowSignModal] = useState(false);
  const [signatures, setSignatures] = useState({ employee: null, employer: null });
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const toggleMenu = () => {
    if (!showDownloadMenu && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({ top: rect.bottom + 4, left: rect.left });
    }
    setShowDownloadMenu((v) => !v);
  };

  useEffect(() => {
    const handler = (e) => {
      if (
        downloadRef.current &&
        !downloadRef.current.contains(e.target) &&
        !e.target.closest(".download-menu")
      ) {
        setShowDownloadMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleDownloadPDF = () => {
    setShowDownloadMenu(false);
    try {
      downloadPDF(formData, signatures);
    } catch (err) {
      console.error("PDF error:", err);
    }
  };

  const handleDownloadDocx = async () => {
    setShowDownloadMenu(false);
    try {
      await downloadDocx(formData, "docx");
    } catch (err) {
      console.error("DOCX error:", err);
    }
  };

  const handleDownloadDoc = async () => {
    setShowDownloadMenu(false);
    try {
      await downloadDocx(formData, "doc");
    } catch (err) {
      console.error("DOC error:", err);
    }
  };

  const handleSignatureSave = (sigs) => {
    setSignatures(sigs);
    setShowSignModal(false);
  };

  const {
    employeeName, employeeId, jobTitle, department,
    startDate, salary, workHours, employerName,
    companyName, companyAddress, contractDate,
    probationPeriod, vacationDays,
  } = formData;

  return (
    <div className="contract-preview-wrapper">
      {/* Action Buttons */}
      <div className="contract-actions">
        <button className="btn btn-sign" onClick={() => setShowSignModal(true)}>
          Sign Contract
        </button>
        <div className="download-wrapper" ref={downloadRef}>
          <button
            ref={btnRef}
            className="btn btn-download"
            onClick={toggleMenu}
          >
            Download
            <span className={`dl-arrow ${showDownloadMenu ? "open" : ""}`}>&#x25BE;</span>
          </button>
          {showDownloadMenu && createPortal(
            <div
              className="download-menu"
              style={{ top: menuPos.top, left: menuPos.left }}
            >
              <button className="dl-item" onClick={handleDownloadPDF}>
                <span className="dl-ext">PDF</span>
                <span className="dl-desc">Portable Document Format</span>
              </button>
              <button className="dl-item" onClick={handleDownloadDocx}>
                <span className="dl-ext">DOCX</span>
                <span className="dl-desc">Microsoft Word (modern)</span>
              </button>
              <button className="dl-item" onClick={handleDownloadDoc}>
                <span className="dl-ext">DOC</span>
                <span className="dl-desc">Microsoft Word (legacy)</span>
              </button>
            </div>,
            document.body
          )}
        </div>
      </div>

      {/* Contract Document */}
      <div className="contract-document" ref={contractRef}>
        <div className="contract-header">
          <h2>EMPLOYMENT CONTRACT</h2>
          <p className="contract-subtitle">Contrat de Travail à Durée Indéterminée</p>
          <div className="contract-meta">
            <span>Date: <Field value={contractDate} fallback="__ / __ / ____" /></span>
          </div>
        </div>

        <div className="contract-body">
          <p className="contract-intro">
            This Employment Contract (<strong>"Agreement"</strong>) is entered into as of{" "}
            <Field value={contractDate} fallback="___________" />, between:
          </p>

          <div className="contract-parties">
            <div className="party-block">
              <h4>EMPLOYER:</h4>
              <p><strong>Company:</strong> <Field value={companyName} /></p>
              <p><strong>Represented by:</strong> <Field value={employerName} /></p>
              <p><strong>Address:</strong> <Field value={companyAddress} /></p>
            </div>
            <div className="party-block">
              <h4>EMPLOYEE:</h4>
              <p><strong>Full Name:</strong> <Field value={employeeName} /></p>
              <p><strong>Employee ID:</strong> <Field value={employeeId} /></p>
            </div>
          </div>

          <div className="contract-section">
            <h4>Article 1 — Position &amp; Department</h4>
            <p>
              The Employee is hired as <Field value={jobTitle} /> in the{" "}
              <Field value={department} /> department.
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 2 — Start Date &amp; Probation</h4>
            <p>
              Employment shall commence on <Field value={startDate} fallback="__ / __ / ____" />.
              The Employee will be subject to a probation period of{" "}
              <Field value={probationPeriod} /> month(s).
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 3 — Compensation</h4>
            <p>
              The Employee shall receive a monthly gross salary of{" "}
              <Field value={salary} /> DZD, paid at the end of each calendar month.
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 4 — Working Hours</h4>
            <p>
              The standard working hours are <Field value={workHours} /> hours per week,
              in accordance with the company's schedule and applicable labor laws.
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 5 — Annual Leave</h4>
            <p>
              The Employee is entitled to <Field value={vacationDays} /> days of paid
              annual leave per year.
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 6 — Confidentiality</h4>
            <p>
              The Employee agrees to maintain strict confidentiality regarding all proprietary,
              sensitive, or trade secret information of <Field value={companyName} />.
            </p>
          </div>

          <div className="contract-section">
            <h4>Article 7 — Termination</h4>
            <p>
              Either party may terminate this Agreement with a written notice of 30 days,
              or as required by applicable labor legislation.
            </p>
          </div>

          {/* Signature Section */}
          <div className="signature-section">
            <div className="sig-block">
              <p className="sig-label">Employer Signature</p>
              {signatures.employer ? (
                <img src={signatures.employer} alt="Employer Signature" className="sig-image" />
              ) : (
                <div className="sig-placeholder" />
              )}
              <p className="sig-name"><Field value={employerName} /></p>
              <p className="sig-title">Employer — <Field value={companyName} /></p>
            </div>
            <div className="sig-block">
              <p className="sig-label">Employee Signature</p>
              {signatures.employee ? (
                <img src={signatures.employee} alt="Employee Signature" className="sig-image" />
              ) : (
                <div className="sig-placeholder" />
              )}
              <p className="sig-name"><Field value={employeeName} /></p>
              <p className="sig-title">Employee — <Field value={jobTitle} /></p>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Modal */}
      {showSignModal && (
        <SignatureModal
          existingSignatures={signatures}
          onSave={handleSignatureSave}
          onClose={() => setShowSignModal(false)}
        />
      )}
    </div>
  );
}
