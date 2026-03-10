import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  UnderlineType,
  PageOrientation,
} from "docx";

const saveBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const f = (value, fallback = "_______________") => value || fallback;

const divider = () =>
  new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "111111" } },
    spacing: { after: 160 },
    children: [],
  });

const sectionTitle = (text) =>
  new Paragraph({
    spacing: { before: 240, after: 80 },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        bold: false,
        size: 18,
        font: "Arial",
        color: "333333",
      }),
    ],
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 4, color: "cccccc" },
    },
  });

const bodyText = (segments) =>
  new Paragraph({
    spacing: { after: 120 },
    children: segments.map(
      ([text, opts = {}]) =>
        new TextRun({
          text,
          font: "Georgia",
          size: 20,
          bold: opts.bold || false,
          underline: opts.underline
            ? { type: UnderlineType.SINGLE, color: "000000" }
            : undefined,
        })
    ),
  });

const fieldRun = (value, fallback = "_______________") =>
  new TextRun({
    text: f(value, fallback),
    bold: !!value,
    underline: { type: UnderlineType.SINGLE, color: "111111" },
    font: "Georgia",
    size: 20,
  });

export async function downloadDocx(formData, ext = "docx") {
  const {
    employeeName, employeeId, jobTitle, department,
    startDate, salary, workHours, employerName,
    companyName, companyAddress, contractDate,
    probationPeriod, vacationDays,
  } = formData;

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { orientation: PageOrientation.PORTRAIT },
            margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 },
          },
        },
        children: [
          /* ── Title ── */
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: "EMPLOYMENT CONTRACT",
                bold: false,
                size: 32,
                font: "Georgia",
                allCaps: true,
                color: "0a0a0a",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: "Contrat de Travail à Durée Indéterminée",
                italics: true,
                size: 18,
                font: "Georgia",
                color: "777777",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [
              new TextRun({ text: "Date: ", size: 18, font: "Arial", color: "555555" }),
              fieldRun(contractDate, "__ / __ / ____"),
            ],
          }),

          divider(),

          /* ── Intro ── */
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: 'This Employment Contract ("Agreement") is entered into as of ',
                font: "Georgia", size: 20,
              }),
              fieldRun(contractDate, "___________"),
              new TextRun({ text: ", between:", font: "Georgia", size: 20 }),
            ],
          }),

          /* ── Parties table ── */
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top:    { style: BorderStyle.SINGLE, size: 4, color: "dddddd" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "dddddd" },
              left:   { style: BorderStyle.SINGLE, size: 4, color: "dddddd" },
              right:  { style: BorderStyle.SINGLE, size: 4, color: "dddddd" },
              insideH:{ style: BorderStyle.NONE },
              insideV:{ style: BorderStyle.SINGLE, size: 4, color: "dddddd" },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    margins: { top: 100, bottom: 100, left: 140, right: 140 },
                    children: [
                      new Paragraph({ children: [ new TextRun({ text: "EMPLOYER", bold: true, size: 18, font: "Arial", color: "333333", allCaps: true }) ] }),
                      bodyText([["Company: ", {}], [f(companyName), { underline: true }]]),
                      bodyText([["Represented by: ", {}], [f(employerName), { underline: true }]]),
                      bodyText([["Address: ", {}], [f(companyAddress), { underline: true }]]),
                    ],
                  }),
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    margins: { top: 100, bottom: 100, left: 140, right: 140 },
                    children: [
                      new Paragraph({ children: [ new TextRun({ text: "EMPLOYEE", bold: true, size: 18, font: "Arial", color: "333333", allCaps: true }) ] }),
                      bodyText([["Full Name: ", {}], [f(employeeName), { underline: true }]]),
                      bodyText([["Employee ID: ", {}], [f(employeeId), { underline: true }]]),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ spacing: { after: 200 }, children: [] }),

          /* ── Articles ── */
          sectionTitle("Article 1 — Position & Department"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "The Employee is hired as ", font: "Georgia", size: 20 }),
              fieldRun(jobTitle),
              new TextRun({ text: " in the ", font: "Georgia", size: 20 }),
              fieldRun(department),
              new TextRun({ text: " department.", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 2 — Start Date & Probation"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "Employment shall commence on ", font: "Georgia", size: 20 }),
              fieldRun(startDate, "__ / __ / ____"),
              new TextRun({ text: ". The Employee will be subject to a probation period of ", font: "Georgia", size: 20 }),
              fieldRun(probationPeriod),
              new TextRun({ text: " month(s).", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 3 — Compensation"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "The Employee shall receive a monthly gross salary of ", font: "Georgia", size: 20 }),
              fieldRun(salary),
              new TextRun({ text: " DZD, paid at the end of each calendar month.", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 4 — Working Hours"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "The standard working hours are ", font: "Georgia", size: 20 }),
              fieldRun(workHours),
              new TextRun({ text: " hours per week, in accordance with the company's schedule and applicable labor laws.", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 5 — Annual Leave"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "The Employee is entitled to ", font: "Georgia", size: 20 }),
              fieldRun(vacationDays),
              new TextRun({ text: " days of paid annual leave per year.", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 6 — Confidentiality"),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({ text: "The Employee agrees to maintain strict confidentiality regarding all proprietary, sensitive, or trade secret information of ", font: "Georgia", size: 20 }),
              fieldRun(companyName),
              new TextRun({ text: ".", font: "Georgia", size: 20 }),
            ],
          }),

          sectionTitle("Article 7 — Termination"),
          new Paragraph({
            spacing: { after: 320 },
            children: [
              new TextRun({ text: "Either party may terminate this Agreement with a written notice of 30 days, or as required by applicable labor legislation.", font: "Georgia", size: 20 }),
            ],
          }),

          divider(),

          /* ── Signatures ── */
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              insideH: { style: BorderStyle.NONE },
              insideV: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    margins: { top: 120, bottom: 120, left: 0, right: 200 },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "EMPLOYER SIGNATURE", size: 16, font: "Arial", color: "777777", allCaps: true })],
                        spacing: { after: 600 },
                      }),
                      new Paragraph({
                        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "555555" } },
                        spacing: { after: 80 },
                        children: [],
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: f(employerName), bold: true, size: 20, font: "Georgia" })],
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: `Employer — ${f(companyName)}`, size: 18, font: "Arial", color: "777777" })],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    margins: { top: 120, bottom: 120, left: 200, right: 0 },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "EMPLOYEE SIGNATURE", size: 16, font: "Arial", color: "777777", allCaps: true })],
                        spacing: { after: 600 },
                      }),
                      new Paragraph({
                        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "555555" } },
                        spacing: { after: 80 },
                        children: [],
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: f(employeeName), bold: true, size: 20, font: "Georgia" })],
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: `Employee — ${f(jobTitle)}`, size: 18, font: "Arial", color: "777777" })],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveBlob(blob, `contract.${ext}`);
}
