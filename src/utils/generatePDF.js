import jsPDF from "jspdf";

const f = (value, fallback = "_______________") => value?.trim() || fallback;

export function downloadPDF(formData, signatures = {}) {
  const {
    employeeName, employeeId, jobTitle, department,
    startDate, salary, workHours, employerName,
    companyName, companyAddress, contractDate,
    probationPeriod, vacationDays,
  } = formData;

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const W = doc.internal.pageSize.getWidth();   // 210
  const ml = 20;   // margin left
  const mr = 20;   // margin right
  const cw = W - ml - mr;   // content width
  let y = 20;

  const LINE = 6;
  const newPage = () => { doc.addPage(); y = 20; };
  const check = (needed = 10) => { if (y + needed > 275) newPage(); };

  // ── helpers ──────────────────────────────────────────────────────────────
  const rule = (thickness = 0.3, color = [17, 17, 17]) => {
    doc.setDrawColor(...color);
    doc.setLineWidth(thickness);
    doc.line(ml, y, W - mr, y);
    y += 4;
  };

  const text = (str, x, opts = {}) => {
    doc.text(str, x, y, opts);
  };

  const para = (str, { size = 10, style = "normal", color = [17, 17, 17], indent = 0, align = "left", gap = LINE } = {}) => {
    check(gap + 4);
    doc.setFontSize(size);
    doc.setFont("times", style);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(str, cw - indent);
    lines.forEach((line) => {
      doc.text(line, ml + indent, y);
      y += gap;
    });
  };

  const label = (str) => {
    check(8);
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(120, 120, 120);
    doc.text(str.toUpperCase(), ml, y);
    y += 4.5;
  };

  const inlineLine = (segments) => {
    check(8);
    let x = ml;
    doc.setFontSize(10);
    segments.forEach(([str, style = "normal", underline = false]) => {
      doc.setFont("times", style);
      doc.setTextColor(17, 17, 17);
      const w = doc.getTextWidth(str);
      doc.text(str, x, y);
      if (underline) {
        doc.setDrawColor(17, 17, 17);
        doc.setLineWidth(0.3);
        doc.line(x, y + 0.8, x + w, y + 0.8);
      }
      x += w;
    });
    y += LINE;
  };

  const sectionHead = (str) => {
    check(14);
    y += 3;
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    doc.text(str.toUpperCase(), ml, y);
    y += 3;
    doc.setDrawColor(210, 210, 210);
    doc.setLineWidth(0.25);
    doc.line(ml, y, W - mr, y);
    y += 5;
  };

  // ── TITLE ─────────────────────────────────────────────────────────────────
  doc.setFontSize(18);
  doc.setFont("times", "normal");
  doc.setTextColor(10, 10, 10);
  doc.text("EMPLOYMENT CONTRACT", W / 2, y, { align: "center" });
  y += 7;

  doc.setFontSize(9);
  doc.setFont("times", "italic");
  doc.setTextColor(120, 120, 120);
  doc.text("Contrat de Travail à Durée Indéterminée", W / 2, y, { align: "center" });
  y += 6;

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(`Date: ${f(contractDate, "__ / __ / ____")}`, W / 2, y, { align: "center" });
  y += 6;

  rule(0.5);

  // ── INTRO ──────────────────────────────────────────────────────────────────
  para(
    `This Employment Contract ("Agreement") is entered into as of ${f(contractDate, "___________")}, between:`
  );
  y += 2;

  // ── PARTIES ───────────────────────────────────────────────────────────────
  const colW = (cw - 6) / 2;
  const col2x = ml + colW + 6;

  // left box
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.25);
  doc.rect(ml, y, colW, 36);
  // right box
  doc.rect(col2x, y, colW, 36);

  const boxY = y + 5;

  // Employer
  doc.setFontSize(7);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(80, 80, 80);
  doc.text("EMPLOYER", ml + 4, boxY);

  doc.setFontSize(9);
  doc.setFont("times", "normal");
  doc.setTextColor(17, 17, 17);
  doc.text(`Company: ${f(companyName)}`, ml + 4, boxY + 6);
  doc.text(`Represented by: ${f(employerName)}`, ml + 4, boxY + 12);
  const addrLines = doc.splitTextToSize(`Address: ${f(companyAddress)}`, colW - 8);
  addrLines.slice(0, 2).forEach((l, i) => doc.text(l, ml + 4, boxY + 18 + i * 5));

  // Employee
  doc.setFontSize(7);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(80, 80, 80);
  doc.text("EMPLOYEE", col2x + 4, boxY);

  doc.setFontSize(9);
  doc.setFont("times", "normal");
  doc.setTextColor(17, 17, 17);
  doc.text(`Full Name: ${f(employeeName)}`, col2x + 4, boxY + 6);
  doc.text(`Employee ID: ${f(employeeId)}`, col2x + 4, boxY + 12);

  y += 42;

  // ── ARTICLES ──────────────────────────────────────────────────────────────
  sectionHead("Article 1 — Position & Department");
  inlineLine([
    ["The Employee is hired as "], [f(jobTitle), "bold", true],
    [" in the "], [f(department), "bold", true], [" department."]
  ]);

  sectionHead("Article 2 — Start Date & Probation");
  inlineLine([
    ["Employment shall commence on "], [f(startDate, "__ / __ / ____"), "bold", true],
    [". Probation period: "], [f(probationPeriod), "bold", true], [" month(s)."]
  ]);

  sectionHead("Article 3 — Compensation");
  inlineLine([
    ["Monthly gross salary: "], [f(salary), "bold", true],
    [" DZD, paid at the end of each calendar month."]
  ]);

  sectionHead("Article 4 — Working Hours");
  inlineLine([
    ["Standard working hours: "], [f(workHours), "bold", true],
    [" hours per week, per applicable labor laws."]
  ]);

  sectionHead("Article 5 — Annual Leave");
  inlineLine([
    ["The Employee is entitled to "], [f(vacationDays), "bold", true],
    [" days of paid annual leave per year."]
  ]);

  sectionHead("Article 6 — Confidentiality");
  para(
    `The Employee agrees to maintain strict confidentiality regarding all proprietary, sensitive, or trade secret information of ${f(companyName)}.`
  );

  sectionHead("Article 7 — Termination");
  para(
    "Either party may terminate this Agreement with a written notice of 30 days, or as required by applicable labor legislation."
  );

  // ── SIGNATURES ────────────────────────────────────────────────────────────
  check(50);
  y += 6;
  rule(0.5);
  y += 4;

  const sigW = (cw - 10) / 2;
  const sig2x = ml + sigW + 10;

  // Labels
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);
  doc.text("EMPLOYER SIGNATURE", ml, y);
  doc.text("EMPLOYEE SIGNATURE", sig2x, y);
  y += 4;

  // Signature images (if signed) or blank space
  const sigImgH = 16;
  const sigImgW = sigW - 4;
  if (signatures.employer) {
    try {
      doc.addImage(signatures.employer, "PNG", ml, y, sigImgW, sigImgH);
    } catch (e) { /* skip if image fails */ }
  }
  if (signatures.employee) {
    try {
      doc.addImage(signatures.employee, "PNG", sig2x, y, sigImgW, sigImgH);
    } catch (e) { /* skip if image fails */ }
  }
  y += sigImgH + 2;

  // Signature lines
  doc.setDrawColor(80, 80, 80);
  doc.setLineWidth(0.4);
  doc.line(ml, y, ml + sigW, y);
  doc.line(sig2x, y, sig2x + sigW, y);
  y += 5;

  // Names & titles
  doc.setFontSize(9);
  doc.setFont("times", "bold");
  doc.setTextColor(17, 17, 17);
  doc.text(f(employerName), ml, y);
  doc.text(f(employeeName), sig2x, y);
  y += 5;

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);
  doc.text(`Employer — ${f(companyName)}`, ml, y);
  doc.text(`Employee — ${f(jobTitle)}`, sig2x, y);

  // ── SAVE ──────────────────────────────────────────────────────────────────
  doc.save("contract.pdf");
}
