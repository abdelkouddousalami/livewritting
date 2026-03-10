# Contract Generator

A split-screen React application for generating employment contracts in real time.  
Fill in the form on the left — the contract preview on the right updates live as you type.  
Sign digitally, then export as **PDF**, **DOCX**, or **DOC**.

---

## Features

- Live contract preview (updates on every keystroke)
- Digital signature pad for both employer and employee
- Export to PDF, DOCX, and DOC
- Classic black & white design with smooth animations
- Fully client-side — no backend required

---

## Project Structure

```
src/
├── components/
│   ├── ContractForm.jsx        # Left panel — all input fields
│   ├── ContractForm.css
│   ├── ContractPreview.jsx     # Right panel — live contract + action buttons
│   ├── ContractPreview.css
│   ├── SignatureModal.jsx      # Signature pad modal (employer + employee)
│   └── SignatureModal.css
├── utils/
│   ├── generatePDF.js          # Programmatic PDF generation with jsPDF
│   └── generateDocx.js         # DOCX / DOC generation with docx
├── App.jsx                     # Root layout — split panels + footer
├── App.css                     # Global layout & animation styles
└── index.css                   # CSS reset
```

---

## Libraries Used

### Runtime Dependencies

| Library | Version | Purpose |
|---|---|---|
| **react** | ^19.2.0 | Core UI framework — components, state, hooks |
| **react-dom** | ^19.2.0 | Renders the React component tree into the browser DOM; used for `createPortal` (dropdown menu rendered outside scroll panels to bypass z-index/overflow clipping) |
| **react-signature-canvas** | ^1.1.0-alpha.2 | Interactive canvas-based signature pad inside the Sign Contract modal — captures freehand drawings as PNG data URLs for both employer and employee |
| **jspdf** | ^4.2.0 | Generates PDF files entirely in-browser using text, lines, rectangles, and image embedding — no DOM screenshot required, ensuring reliable output regardless of CSS transforms |
| **docx** | ^9.6.1 | Generates `.docx` and `.doc` Word documents programmatically — builds structured `Paragraph`, `TextRun`, `Table`, and `TableCell` blocks with custom fonts, borders, and underlines |
| **file-saver** | ^2.0.5 | Installed as a peer dependency alongside `docx`; actual file saving uses native `URL.createObjectURL` + anchor click for zero-dependency reliability |
| **html2canvas** | ^1.4.1 | Installed but no longer active — was originally used to screenshot the contract DOM for PDF export; replaced by the programmatic `generatePDF.js` approach after CSS `transform` animations caused blank output |

### Dev Dependencies

| Library | Version | Purpose |
|---|---|---|
| **vite** | ^8.0.0-beta.13 | Build tool and dev server — provides fast HMR (Hot Module Replacement) during development |
| **@vitejs/plugin-react** | ^5.1.1 | Vite plugin that enables the React JSX transform and Fast Refresh |
| **eslint** | ^9.39.1 | Static code analysis to catch errors and enforce consistent code style |
| **eslint-plugin-react-hooks** | ^7.0.1 | ESLint rules that enforce correct usage of React hooks (e.g. exhaustive dependency arrays) |
| **eslint-plugin-react-refresh** | ^0.4.24 | ESLint rules to ensure components are compatible with Vite's Fast Refresh |
| **@eslint/js** | ^9.39.1 | ESLint's built-in JS rule set |
| **globals** | ^16.5.0 | Provides global variable definitions (browser, node) used in the ESLint flat config |
| **@types/react** | ^19.2.7 | TypeScript type definitions for React (IDE autocompletion and type checking) |
| **@types/react-dom** | ^19.2.3 | TypeScript type definitions for ReactDOM |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Crafted by Meriem Salhi

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
