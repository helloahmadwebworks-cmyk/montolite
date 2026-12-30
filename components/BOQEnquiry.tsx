"use client";

import React, { useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  Upload,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/brands";
import type { ProductCategory } from "@/data/products";
import type { TdsRequestPayload } from "./ProductCatalog";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

type DivisionOption = Exclude<ProductCategory, "All">;
type WhatsAppAction = "Get a price" | "Check stock" | "Request TDS";

const DIVISION_OPTIONS: Array<{
  value: DivisionOption;
  label: string;
  subtitle: string;
}> = [
  {
    value: "Tools",
    label: "Tools",
    subtitle: "Brevetti Montolit · BIHUI",
  },
  {
    value: "Construction Chemicals",
    label: "Chemicals",
    subtitle: "Mapei · Saveto · Laticrete · Weber · Kerakoll",
  },
  {
    value: "PPE",
    label: "PPE",
    subtitle: "Friction Safety (Footwear, Gloves & Eyewear)",
  },
];

const ACTION_OPTIONS: WhatsAppAction[] = [
  "Get a price",
  "Check stock",
  "Request TDS",
];

const ROLE_OPTIONS = [
  "Contractor",
  "Procurement / Buyer",
  "Site Engineer",
  "Architect / Designer",
  "Project Manager",
  "Developer",
  "Other",
];

const ALLOWED_EXTENSIONS = [
  "pdf",
  "xls",
  "xlsx",
  "csv",
  "doc",
  "docx",
  "dwg",
  "png",
  "jpg",
  "jpeg",
  "webp",
];
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface BOQEnquiryProps {
  pendingTdsRequest: (TdsRequestPayload & { nonce: number }) | null;
}

export function BOQEnquiry({ pendingTdsRequest }: BOQEnquiryProps) {
  const fileInputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Left: BOQ Form state
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState(ROLE_OPTIONS[0]);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Right: Interactive WhatsApp Sales Desk state
  const [waCategory, setWaCategory] = useState<DivisionOption>("Tools");
  const [waAction, setWaAction] = useState<WhatsAppAction>("Get a price");
  const [waReference, setWaReference] = useState("");

  // Sync incoming TDS requests from catalog cards or quick-view modal
  const [lastTdsNonce, setLastTdsNonce] = useState<number | null>(null);
  if (pendingTdsRequest && pendingTdsRequest.nonce !== lastTdsNonce) {
    setLastTdsNonce(pendingTdsRequest.nonce);
    setWaCategory(pendingTdsRequest.category);
    setWaAction("Request TDS");
    setWaReference(
      `${pendingTdsRequest.modelCode} — ${pendingTdsRequest.productName}`
    );
    setMessage((prev) => {
      const line = `Please share the official TDS / SDS and trade availability for ${pendingTdsRequest.productName} (${pendingTdsRequest.modelCode}).`;
      if (prev.includes(pendingTdsRequest.modelCode)) return prev;
      return prev ? `${prev}\n${line}` : line;
    });
    setSubmittedRef(null);
  }

  const validateAndAttach = (file: File | undefined) => {
    if (!file) return;
    setFileError(null);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError(
        `Unsupported file format (.${ext || "unknown"}). Please attach PDF, Excel, Word, DWG, or Image files.`
      );
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError(
        `File exceeds 8 MB limit (${formatBytes(file.size)}). Please attach a smaller BOQ file or email directly to ${COMPANY_INFO.email}.`
      );
      return;
    }
    setAttachedFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndAttach(e.dataTransfer.files?.[0]);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim() || !company.trim() || !phone.trim()) {
      setFormError(
        "Please complete your Name, Company, and Phone / WhatsApp number."
      );
      return;
    }
    const code = `MTL-BOQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const waMessage = useMemo(() => {
    const lines = [
      "Dear Montolite Sales Desk (Al Quoz WH-4),",
      "",
      `Division: ${waCategory === "Construction Chemicals" ? "Chemicals (Construction Chemicals)" : waCategory}`,
      `Request: ${waAction}`,
    ];
    if (waReference.trim()) {
      lines.push(`Item / SKU: ${waReference.trim()}`);
    }
    lines.push("");
    lines.push(
      waAction === "Request TDS"
        ? "Could you please share the official TDS / SDS datasheet and UAE lead time?"
        : waAction === "Check stock"
          ? "Please confirm ready stock quantity at Al Quoz WH-4 and dispatch timeline."
          : "Please share your trade quotation and bulk pricing terms for this requirement."
    );
    return lines.join("\n");
  }, [waCategory, waAction, waReference]);

  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    waMessage
  )}`;

  const submittedWhatsAppHref = useMemo(() => {
    const summary = [
      `Dear Montolite Sales Desk — BOQ Enquiry Ref: ${submittedRef ?? ""}`,
      `Name: ${name}`,
      `Company: ${company} (${role})`,
      `Phone: ${phone}`,
      attachedFile
        ? `Attached BOQ: ${attachedFile.name} (${formatBytes(attachedFile.size)})`
        : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
  }, [submittedRef, name, company, role, phone, attachedFile, message]);

  const submittedMailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `BOQ Enquiry ${submittedRef ?? ""} — ${company}`
    );
    const body = encodeURIComponent(
      [
        `Reference: ${submittedRef ?? ""}`,
        `Name: ${name}`,
        `Company: ${company}`,
        `Role: ${role}`,
        `Phone / WhatsApp: ${phone}`,
        attachedFile
          ? `BOQ File (please attach): ${attachedFile.name} (${formatBytes(attachedFile.size)})`
          : "",
        "",
        message.trim(),
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  }, [submittedRef, name, company, role, phone, attachedFile, message]);

  return (
    <section
      id="boq-enquiry"
      aria-label="BOQ Upload and Interactive WhatsApp Sales Desk"
      className="w-full overflow-x-hidden border-b border-[#E3E1DC] bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
        className="w-full px-6 py-16 md:px-12 lg:px-16 lg:py-24"
      >
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#0C0C0D] sm:text-3xl">
            BOQ &amp; Sales Desk
          </h2>
          <p className="mt-1.5 text-sm text-[#5C5C60]">
            Upload your BOQ for a quote or message our team directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT: BOQ Upload & Trade Enquiry Form (7 cols) */}
          <div className="min-w-0 rounded-[4px] border border-[#E3E1DC] bg-[#F7F7F5]/65 p-5 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#E3E1DC] pb-4">
              <div>
                <h3 className="font-sans text-base font-semibold text-[#0C0C0D]">
                  BOQ Enquiry Form
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#5C5C60]">
                  PDF, Excel, Word, DWG, or Image · Max 8 MB
                </p>
              </div>
              <FileSpreadsheet
                className="h-5 w-5 shrink-0 text-[#F28C28]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[10px] border border-[#E3E1DC] bg-[#F7F7F5] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
                      Enquiry Prepared · {submittedRef}
                    </p>
                    <h4 className="font-heading mt-1 text-2xl font-bold text-[#0C0C0D]">
                      Ready to dispatch to our trade desk.
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5C60]">
                      Your BOQ summary for{" "}
                      <span className="font-semibold text-[#0C0C0D]">
                        {company}
                      </span>{" "}
                      is ready. Forward it directly via WhatsApp or email (attach{" "}
                      {attachedFile ? (
                        <span className="font-mono text-xs text-[#0C0C0D]">
                          {attachedFile.name}
                        </span>
                      ) : (
                        "your BOQ file if available"
                      )}
                      ) so our Al Quoz estimators respond immediately.
                    </p>

                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#F28C28] px-5 py-2.5 text-xs font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Summary on WhatsApp</span>
                      </a>
                      <a
                        href={submittedMailtoHref}
                        className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#0C0C0D] bg-[#0C0C0D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-black/85"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email {COMPANY_INFO.email}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setAttachedFile(null);
                        setMessage("");
                      }}
                      className="mt-5 font-mono text-[11px] font-medium text-[#5C5C60] underline underline-offset-4 hover:text-[#0C0C0D] cursor-pointer"
                    >
                      Prepare another BOQ enquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="boq-name"
                      className="block text-xs font-medium text-[#0C0C0D]"
                    >
                      Name *
                    </label>
                    <input
                      id="boq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Tariq Al Mansouri"
                      className="mt-1.5 w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/65 transition-colors focus:border-[#0C0C0D] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="boq-company"
                      className="block text-xs font-medium text-[#0C0C0D]"
                    >
                      Company *
                    </label>
                    <input
                      id="boq-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g., Gulf Fit-Out Contracting LLC"
                      className="mt-1.5 w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/65 transition-colors focus:border-[#0C0C0D] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="boq-role"
                      className="block text-xs font-medium text-[#0C0C0D]"
                    >
                      Role
                    </label>
                    <select
                      id="boq-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="mt-1.5 w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 text-base text-[#0C0C0D] transition-colors focus:border-[#0C0C0D] focus:bg-white focus:outline-none cursor-pointer sm:text-sm"
                    >
                      {ROLE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="boq-phone"
                      className="block text-xs font-medium text-[#0C0C0D]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="boq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="mt-1.5 w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 font-mono text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/65 transition-colors focus:border-[#0C0C0D] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="boq-message"
                    className="block text-xs font-medium text-[#0C0C0D]"
                  >
                    Notes
                  </label>
                  <textarea
                    id="boq-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share required brands, model codes, delivery location in the UAE, or target schedule…"
                    className="mt-1.5 w-full resize-y rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/65 transition-colors focus:border-[#0C0C0D] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>

                {/* Drag-and-Drop BOQ Upload */}
                <div>
                  <span className="block text-xs font-medium text-[#0C0C0D]">
                    Attach BOQ (optional)
                  </span>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`mt-1.5 flex flex-col items-center justify-center rounded-[8px] border border-dashed px-4 py-6 text-center transition-colors ${
                      isDragging
                        ? "border-[#F28C28] bg-[#F28C28]/10"
                        : "border-[#CFCBC2] bg-[#F7F7F5]/75 hover:border-[#0C0C0D]"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      id={fileInputId}
                      type="file"
                      accept={ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(",")}
                      onChange={(e) => validateAndAttach(e.target.files?.[0])}
                      className="sr-only"
                    />

                    {attachedFile ? (
                      <div className="flex w-full items-center justify-between gap-3 rounded-[6px] border border-[#E3E1DC] bg-white px-3.5 py-2.5 text-left">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Paperclip
                            className="h-4 w-4 shrink-0 text-[#F28C28]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#0C0C0D]">
                              {attachedFile.name}
                            </p>
                            <p className="font-mono text-[10.5px] text-[#5C5C60] tabular-nums">
                              {formatBytes(attachedFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAttachedFile(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          aria-label="Remove attached BOQ file"
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[#E3E1DC] text-[#5C5C60] hover:border-[#0C0C0D] hover:text-[#0C0C0D] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload
                          className="h-5 w-5 text-[#5C5C60]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-xs text-[#5C5C60]">
                          Drag &amp; drop your BOQ here, or{" "}
                          <label
                            htmlFor={fileInputId}
                            className="font-semibold text-[#0C0C0D] underline decoration-[#F28C28] underline-offset-4 hover:text-[#D97716] cursor-pointer"
                          >
                            browse files
                          </label>
                        </p>
                        <p className="mt-1 font-mono text-[10.5px] text-[#5C5C60]">
                          PDF · XLS/XLSX · CSV · DOC/DOCX · DWG · PNG/JPG (max 8
                          MB)
                        </p>
                      </>
                    )}
                  </div>

                  {fileError && (
                    <p
                      role="alert"
                      className="mt-2 font-mono text-[11px] font-medium text-red-700"
                    >
                      {fileError}
                    </p>
                  )}
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-[6px] border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-col justify-between gap-3 border-t border-[#E3E1DC] pt-5 sm:flex-row sm:items-center">
                  <p className="font-mono text-[10.5px] text-[#5C5C60]">
                    Direct email:{" "}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#0C0C0D] underline underline-offset-4"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#0C0C0D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/85 active:scale-[0.98] cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                    <span>Submit BOQ Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Interactive WhatsApp Sales Desk Composer (5 cols) */}
          <div className="min-w-0 rounded-[4px] border border-[#E3E1DC] bg-[#F7F7F5]/65 p-5 sm:p-8 lg:col-span-5">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#E3E1DC] pb-4">
              <div>
                <h3 className="font-sans text-base font-semibold text-[#0C0C0D]">
                  WhatsApp Sales Desk
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#5C5C60]">
                  Compose a pre-filled trade message
                </p>
              </div>
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#F28C28] text-[#0C0C0D]"
                aria-hidden="true"
              >
                <MessageCircle className="h-4 w-4" />
              </span>
            </div>

            {/* Step 1: Division */}
            <div>
              <span className="block text-xs font-medium text-[#5C5C60]">
                Category
              </span>
              <div className="mt-2.5 space-y-2">
                {DIVISION_OPTIONS.map((opt) => {
                  const active = waCategory === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setWaCategory(opt.value)}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#0C0C0D] bg-[#0C0C0D] text-white"
                          : "border-[#E3E1DC] bg-[#F7F7F5] text-[#0C0C0D] hover:border-[#0C0C0D]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p
                          className={`truncate text-[11px] ${
                            active ? "text-[#A1A1A6]" : "text-[#5C5C60]"
                          }`}
                        >
                          {opt.subtitle}
                        </p>
                      </div>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          active ? "bg-[#F28C28]" : "bg-[#CFCBC2]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Action */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[#5C5C60]">
                Action
              </span>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {ACTION_OPTIONS.map((action) => {
                  const active = waAction === action;
                  return (
                    <button
                      key={action}
                      type="button"
                      onClick={() => setWaAction(action)}
                      aria-pressed={active}
                      className={`rounded-[6px] border px-2 py-2.5 text-center font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#F28C28] bg-[#F28C28] text-[#0C0C0D]"
                          : "border-[#E3E1DC] bg-[#F7F7F5] text-[#5C5C60] hover:border-[#0C0C0D] hover:text-[#0C0C0D]"
                      }`}
                    >
                      {action}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional SKU / Item note */}
            <div className="mt-5">
              <label
                htmlFor="wa-reference"
                className="block text-xs font-medium text-[#5C5C60]"
              >
                Product or code (optional)
              </label>
              <input
                id="wa-reference"
                type="text"
                value={waReference}
                onChange={(e) => setWaReference(e.target.value)}
                placeholder="e.g., 125BPCL, LAT-254, Art. 035"
                className="mt-1.5 w-full rounded-[6px] border border-[#E3E1DC] bg-[#F7F7F5] px-3.5 py-2.5 font-mono text-base text-[#0C0C0D] placeholder:text-[#5C5C60]/65 focus:border-[#0C0C0D] focus:bg-white focus:outline-none sm:text-xs"
              />
            </div>

            {/* Message Preview */}
            <div className="mt-5 rounded-[8px] border border-[#E3E1DC] bg-[#F7F7F5] p-3.5">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#5C5C60]">
                Message Preview
              </p>
              <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-[#0C0C0D]">
                {waMessage}
              </pre>
            </div>

            {/* Launch WhatsApp */}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#0C0C0D] transition-colors hover:bg-[#D97716] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Open in WhatsApp</span>
            </a>

            <p className="mt-3 text-center font-mono text-[10.5px] text-[#5C5C60] tabular-nums">
              {COMPANY_INFO.phoneDisplay} · {COMPANY_INFO.tradeHours}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
