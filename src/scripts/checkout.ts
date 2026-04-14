import type { CartItem } from "./cart";
import { business } from "../config/business";

type Strings = {
  whatsappIntro: string; whatsappOrder: string; whatsappTotal: string; whatsappFooter: string;
  receiptTitle: string; receiptOrder: string; receiptDate: string; receiptClient: string;
  receiptItem: string; receiptQty: string; receiptUnit: string; receiptSubtotal: string;
  receiptThanks: string; total: string;
};

const currency = "S/";
const fmt = (n: number) => `${currency} ${n.toFixed(2)}`;

function orderId() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

export function sendWhatsApp(items: CartItem[], s: Strings) {
  const oid = orderId();
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const lines = items.map((i) => `• ${i.qty}× ${i.name} — ${fmt(i.price * i.qty)}`);
  const text = [
    s.whatsappIntro,
    "",
    `*${s.whatsappOrder} #${oid}*`,
    ...lines,
    "",
    `*${s.whatsappTotal}: ${fmt(total)}*`,
    "",
    s.whatsappFooter,
  ].join("\n");
  const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function generateReceipt(items: CartItem[], s: Strings) {
  const mod: any = await import("jspdf");
  const JsPDFCtor = mod.jsPDF || mod.default?.jsPDF || mod.default;
  if (!JsPDFCtor) throw new Error("jsPDF constructor not found in module");
  const doc = new JsPDFCtor({ unit: "mm", format: "a5" });
  const oid = orderId();
  const now = new Date().toLocaleString();
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 16;

  // Restrained palette — only one accent
  const INK: [number, number, number] = [20, 20, 20];
  const MUTED: [number, number, number] = [155, 155, 155];
  const HAIRLINE: [number, number, number] = [230, 230, 230];
  const ACCENT: [number, number, number] = [31, 90, 61];

  const setColor = (c: [number, number, number]) => doc.setTextColor(c[0], c[1], c[2]);
  const setFill = (c: [number, number, number]) => doc.setFillColor(c[0], c[1], c[2]);
  const setStroke = (c: [number, number, number]) => doc.setDrawColor(c[0], c[1], c[2]);
  const hr = (x1: number, x2: number, yy: number) => {
    setStroke(HAIRLINE); doc.setLineWidth(0.2); doc.line(x1, yy, x2, yy);
  };

  let y = M + 6;

  // ─── BRAND (small, left-aligned) ────────────────────────────
  setFill(ACCENT);
  doc.circle(M + 1.6, y - 2.6, 1.6, "F");
  setColor(INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(business.name, M + 5.5, y - 1.8);
  setColor(MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text(business.website, W - M, y - 1.8, { align: "right" });

  y += 2;
  hr(M, W - M, y);
  y += 12;

  // ─── RECEIPT TITLE ──────────────────────────────────────────
  setColor(INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(s.receiptTitle, M, y);
  y += 6;
  setColor(MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(`#${oid}`, M, y);
  y += 12;

  // ─── META GRID (label / value) ──────────────────────────────
  const colW = (W - M * 2) / 3;
  const meta = [
    { label: s.receiptDate, value: now },
    { label: s.receiptClient, value: "—" },
    { label: "RUC", value: business.ruc },
  ];
  meta.forEach((m, i) => {
    const x = M + colW * i;
    setColor(MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.text(m.label.toUpperCase(), x, y);
    setColor(INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(m.value, x, y + 5);
  });
  y += 14;
  hr(M, W - M, y);
  y += 8;

  // ─── TABLE ──────────────────────────────────────────────────
  const col = {
    item: M,
    qty: W - M - 54,
    unit: W - M - 28,
    sub: W - M,
  };

  // Table header labels (no background, just muted caps)
  setColor(MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text(s.receiptItem.toUpperCase(), col.item, y);
  doc.text(s.receiptQty.toUpperCase(), col.qty, y, { align: "right" });
  doc.text(s.receiptUnit.toUpperCase(), col.unit, y, { align: "right" });
  doc.text(s.receiptSubtotal.toUpperCase(), col.sub, y, { align: "right" });
  y += 4;
  hr(M, W - M, y);
  y += 6;

  // Rows — hairline separators, no fills
  items.forEach((i, idx) => {
    const sub = i.price * i.qty;
    const nameTrim = i.name.length > 34 ? i.name.slice(0, 33) + "…" : i.name;

    setColor(INK);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(nameTrim, col.item, y);

    setColor(MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(`× ${i.qty}`, col.qty, y, { align: "right" });
    doc.text(fmt(i.price), col.unit, y, { align: "right" });

    setColor(INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text(fmt(sub), col.sub, y, { align: "right" });

    y += 5;
    if (idx < items.length - 1) { hr(M, W - M, y); y += 5; }
  });

  y += 6;
  hr(M, W - M, y);
  y += 8;

  // ─── TOTAL (single, large, restrained) ──────────────────────
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  setColor(MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text(`${itemCount} ${itemCount === 1 ? "item" : "items"}`, col.item, y);

  setColor(MUTED);
  doc.setFontSize(7);
  doc.text(s.total.toUpperCase(), col.sub, y - 1, { align: "right" });
  setColor(INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(fmt(subtotal), col.sub, y + 6, { align: "right" });

  // ─── FOOTER (small, muted, hairline) ────────────────────────
  const footY = H - M - 2;
  hr(M, W - M, footY - 10);
  setColor(MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text(s.receiptThanks, M, footY - 4);
  doc.setFontSize(6.5);
  doc.text(`${business.address}  ·  WhatsApp +${business.whatsapp}  ·  ${business.email}`, M, footY);

  const blob: Blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
