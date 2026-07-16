/**
 * Shared design system for the VreauDigitalizare Word documents.
 * Keeps the exact same look (colors, typography, cover, header/footer, figures)
 * across both the user guide and the technical documentation.
 */
import fs from "fs";
import path from "path";
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  ImageRun, PageBreak, BorderStyle, Header, Footer, PageNumber, TableOfContents,
} from "docx";

export const ROOT = process.cwd();
export const SHOTS = path.join(ROOT, "docs", "screenshots");

export const VIOLET = "7C3AED";
export const FUCHSIA = "C026D3";
export const INK = "1E1B2E";
export const GRAY = "6B7280";

function pngSize(file) {
  const buf = fs.readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// ── Building blocks ──────────────────────────────────────────────────────────
export const H1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 160 },
    children: [new TextRun({ text, bold: true, color: VIOLET, size: 32, font: "Calibri" })],
  });

export const H2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 100 },
    children: [new TextRun({ text, bold: true, color: INK, size: 26, font: "Calibri" })],
  });

export const P = (text, opts = {}) =>
  new Paragraph({
    spacing: { after: 140, line: 276 },
    alignment: AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, size: 22, color: opts.color || "2B2B2B", font: "Calibri", ...opts })],
  });

export const BULLET = (label, text) =>
  new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 90, line: 270 },
    children: [
      ...(label ? [new TextRun({ text: label + ": ", bold: true, size: 22, color: INK, font: "Calibri" })] : []),
      new TextRun({ text, size: 22, color: "2B2B2B", font: "Calibri" }),
    ],
  });

// Numbered step, used by the user guide
export const STEP = (n, text) =>
  new Paragraph({
    spacing: { after: 110, line: 276 },
    children: [
      new TextRun({ text: `Pasul ${n}  `, bold: true, size: 22, color: FUCHSIA, font: "Calibri" }),
      new TextRun({ text, size: 22, color: "2B2B2B", font: "Calibri" }),
    ],
  });

// Monospace-styled inline code / command line, used by the technical doc
export const CODE = (text) =>
  new Paragraph({
    spacing: { before: 60, after: 140 },
    shading: { fill: "F3F0FB" },
    border: {
      top: { style: BorderStyle.SINGLE, size: 2, color: "E5E1F5" },
      bottom: { style: BorderStyle.SINGLE, size: 2, color: "E5E1F5" },
      left: { style: BorderStyle.SINGLE, size: 12, color: VIOLET },
      right: { style: BorderStyle.SINGLE, size: 2, color: "E5E1F5" },
    },
    children: [new TextRun({ text, font: "Consolas", size: 20, color: INK })],
  });

// Small colored "chip" heading for a technology entry
export const TECH = (name, tagline) =>
  new Paragraph({
    spacing: { before: 200, after: 60 },
    children: [
      new TextRun({ text: name, bold: true, size: 24, color: VIOLET, font: "Calibri" }),
      ...(tagline ? [new TextRun({ text: "  —  " + tagline, size: 22, color: GRAY, font: "Calibri", italics: true })] : []),
    ],
  });

export function figure(fileName, caption, maxW = 600, maxH = 760) {
  const file = path.join(SHOTS, fileName);
  if (!fs.existsSync(file)) return [];
  const { width, height } = pngSize(file);
  const scale = Math.min(maxW / width, maxH / height, 1);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 40 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        left: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
        right: { style: BorderStyle.SINGLE, size: 4, color: "E5E7EB" },
      },
      children: [new ImageRun({ type: "png", data: fs.readFileSync(file), transformation: { width: w, height: h } })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 220 },
      children: [new TextRun({ text: caption, italics: true, size: 18, color: GRAY, font: "Calibri" })],
    }),
  ];
}

export const spacer = () => new Paragraph({ spacing: { after: 120 }, children: [] });
export const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

// ── Cover + Cuprins ──────────────────────────────────────────────────────────
export function cover(subtitle, docType) {
  return [
    new Paragraph({ spacing: { before: 1600, after: 0 }, alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "VREAU", bold: true, size: 72, color: INK, font: "Calibri" }),
                 new TextRun({ text: "DIGITALIZARE", bold: true, size: 72, color: VIOLET, font: "Calibri" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
      children: [new TextRun({ text: subtitle, size: 30, color: FUCHSIA, font: "Calibri", bold: true })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
      children: [new TextRun({ text: docType, size: 26, color: GRAY, font: "Calibri" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1600 },
      children: [new TextRun({ text: "vreaudigitalizare.eu", size: 22, color: VIOLET, font: "Calibri", bold: true })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 },
      children: [new TextRun({ text: "Iulie 2026", size: 20, color: GRAY, font: "Calibri" })] }),
    pageBreak(),
    new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "Cuprins", bold: true, color: VIOLET, size: 32, font: "Calibri" })] }),
    new TableOfContents("Cuprins", { hyperlink: true, headingStyleRange: "1-2" }),
    pageBreak(),
  ];
}

// ── Document assembler ───────────────────────────────────────────────────────
export function buildDoc({ title, description, headerText, children }) {
  return new Document({
    creator: "VreauDigitalizare",
    title,
    description,
    styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
    sections: [
      {
        properties: { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } },
        headers: {
          default: new Header({
            children: [new Paragraph({ alignment: AlignmentType.RIGHT,
              children: [new TextRun({ text: headerText, size: 16, color: "9CA3AF", font: "Calibri" })] })],
          }),
        },
        footers: {
          default: new Footer({
            children: [new Paragraph({ alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: "Pagina ", size: 16, color: "9CA3AF", font: "Calibri" }),
                         new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "9CA3AF", font: "Calibri" })] })],
          }),
        },
        children,
      },
    ],
  });
}

export async function writeDoc(doc, outName) {
  const OUT = path.join(ROOT, "docs", outName);
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUT, buffer);
  console.log(`✅ Document generat: ${OUT}`);
  console.log(`   Mărime: ${(buffer.length / 1024).toFixed(0)} KB`);
}
