import { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import "./SignatureModal.css";

export default function SignatureModal({ existingSignatures, onSave, onClose }) {
  const employerSigRef = useRef(null);
  const employeeSigRef = useRef(null);
  const [activeTab, setActiveTab] = useState("employer");
  const [saved, setSaved] = useState({
    employer: existingSignatures.employer || null,
    employee: existingSignatures.employee || null,
  });

  const clearCurrent = () => {
    if (activeTab === "employer") employerSigRef.current?.clear();
    else employeeSigRef.current?.clear();
  };

  const saveCurrentSig = () => {
    const ref = activeTab === "employer" ? employerSigRef.current : employeeSigRef.current;
    if (ref && !ref.isEmpty()) {
      const dataUrl = ref.toDataURL("image/png");
      setSaved((prev) => ({ ...prev, [activeTab]: dataUrl }));
    }
  };

  const handleFinalSave = () => {
    // auto-save current tab if not empty
    const ref = activeTab === "employer" ? employerSigRef.current : employeeSigRef.current;
    let updatedSaved = { ...saved };
    if (ref && !ref.isEmpty()) {
      updatedSaved[activeTab] = ref.toDataURL("image/png");
    }
    onSave(updatedSaved);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h3>Sign the Contract</h3>
          <button className="modal-close" onClick={onClose}>&#x2715;</button>
        </div>

        {/* Tabs */}
        <div className="sig-tabs">
          <button
            className={`sig-tab ${activeTab === "employer" ? "active" : ""}`}
            onClick={() => setActiveTab("employer")}
          >
            Employer Signature
            {saved.employer && <span className="sig-done-badge">✓</span>}
          </button>
          <button
            className={`sig-tab ${activeTab === "employee" ? "active" : ""}`}
            onClick={() => setActiveTab("employee")}
          >
            Employee Signature
            {saved.employee && <span className="sig-done-badge">✓</span>}
          </button>
        </div>

        {/* Canvas Area */}
        <div className="sig-canvas-wrapper">
          <div style={{ display: activeTab === "employer" ? "block" : "none" }}>
            <SignatureCanvas
              ref={employerSigRef}
              penColor="#1a237e"
              canvasProps={{ className: "sig-canvas", width: 480, height: 200 }}
            />
          </div>
          <div style={{ display: activeTab === "employee" ? "block" : "none" }}>
            <SignatureCanvas
              ref={employeeSigRef}
              penColor="#1a237e"
              canvasProps={{ className: "sig-canvas", width: 480, height: 200 }}
            />
          </div>
          <p className="sig-hint">Draw your signature above</p>
        </div>

        {/* Per-tab actions */}
        <div className="sig-actions">
          <button className="btn btn-clear" onClick={clearCurrent}>Clear</button>
          <button className="btn btn-save-sig" onClick={saveCurrentSig}>
            Save Signature
          </button>
        </div>

        {/* Saved previews */}
        {(saved.employer || saved.employee) && (
          <div className="sig-previews">
            {saved.employer && (
              <div className="sig-preview-item">
                <p>Employer:</p>
                <img src={saved.employer} alt="Employer sig" />
              </div>
            )}
            {saved.employee && (
              <div className="sig-preview-item">
                <p>Employee:</p>
                <img src={saved.employee} alt="Employee sig" />
              </div>
            )}
          </div>
        )}

        {/* Final apply */}
        <div className="modal-footer">
          <button className="btn btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn btn-apply" onClick={handleFinalSave}>
            Apply to Contract
          </button>
        </div>
      </div>
    </div>
  );
}
