"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/lib/products";
import { machines } from "@/lib/machines";
import {
  getAttribution,
  trackEvent,
  trackLeadConversion,
  type QuoteModalDetail,
} from "@/lib/analytics";

type Status = "idle" | "sending" | "success" | "error";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTS = [".pdf", ".dwg", ".dxf", ".step", ".stp", ".png", ".jpg", ".jpeg"];

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedInterest, setSelectedInterest] = useState("");
  const [messageText, setMessageText] = useState("");
  const [triggerLocation, setTriggerLocation] = useState("unknown");
  const [drawingFile, setDrawingFile] = useState<{
    name: string;
    type: string;
    size: number;
    base64: string;
  } | null>(null);
  const [fileError, setFileError] = useState("");

  const firstInput = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openedAtRef = useRef<number>(0);
  const startedRef = useRef<boolean>(false);
  const submittedRef = useRef<boolean>(false);
  const touchedFieldsRef = useRef<Set<string>>(new Set());
  const lastFieldRef = useRef<string>("none");

  const reportAbandonIfNeeded = useCallback(
    (closeReason: string) => {
      if (startedRef.current && !submittedRef.current) {
        trackEvent("quote_form_abandon", {
          close_reason: closeReason,
          trigger_location: triggerLocation,
          fields_filled_count: touchedFieldsRef.current.size,
          last_field_touched: lastFieldRef.current,
          time_in_form_ms: Math.max(0, Date.now() - openedAtRef.current),
        });
      }
      startedRef.current = false;
    },
    [triggerLocation]
  );

  const closeModal = useCallback(
    (reason = "button") => {
      reportAbandonIfNeeded(reason);
      setOpen(false);
      setTimeout(() => openerRef.current?.focus(), 50);
    },
    [reportAbandonIfNeeded]
  );

  useEffect(() => {
    const handler = (e: Event) => {
      openerRef.current = document.activeElement as HTMLElement | null;
      const custom = e as CustomEvent<QuoteModalDetail>;
      const trigger = custom.detail?.trigger || "page_cta";
      const interest = custom.detail?.interest || "";
      const prefill = custom.detail?.prefillMessage || "";

      setTriggerLocation(trigger);
      setSelectedInterest(interest);
      setMessageText(prefill);
      setDrawingFile(null);
      setFileError("");
      setStatus("idle");
      setErrorMsg("");
      openedAtRef.current = Date.now();
      startedRef.current = false;
      submittedRef.current = false;
      touchedFieldsRef.current = new Set();
      lastFieldRef.current = "none";
      setOpen(true);

      trackEvent("quote_modal_open", {
        trigger_location: trigger,
        preselected_interest: interest || "none",
      });
    };

    window.addEventListener("open-quote-modal", handler);
    return () => window.removeEventListener("open-quote-modal", handler);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => firstInput.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal("escape_key");
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        reportAbandonIfNeeded("tab_hidden");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [open, closeModal, reportAbandonIfNeeded]);

  function handleFieldFocus(fieldName: string) {
    lastFieldRef.current = fieldName;
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("quote_form_start", {
        first_field: fieldName,
        trigger_location: triggerLocation,
      });
    }
  }

  function handleFieldBlur(fieldName: string, value: string) {
    if (value.trim().length > 0 && !touchedFieldsRef.current.has(fieldName)) {
      touchedFieldsRef.current.add(fieldName);
      trackEvent("quote_field_completed", {
        field_name: fieldName,
        fields_completed_count: touchedFieldsRef.current.size,
      });
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) {
      setDrawingFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setFileError("Accepted formats: PDF, DWG, DXF, STEP, STP, PNG, or JPG.");
      setDrawingFile(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError("File size must be under 5 MB. For larger CAD packages, email sedvikind@gmail.com.");
      setDrawingFile(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      setDrawingFile({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        base64,
      });
      handleFieldFocus("drawing_attachment");
      handleFieldBlur("drawing_attachment", file.name);
      trackEvent("quote_drawing_attached", {
        file_extension: lower.slice(lower.lastIndexOf(".")),
        file_size_kb: Math.round(file.size / 1024),
      });
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const interest = (form.elements.namedItem("machine") as HTMLSelectElement).value;
    const attribution = getAttribution();

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      machine: interest,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      attachment: drawingFile
        ? {
            filename: drawingFile.name,
            contentType: drawingFile.type,
            contentBase64: drawingFile.base64,
          }
        : undefined,
      attribution: {
        ...(attribution || {}),
        submitted_from_path: window.location.pathname,
        trigger_location: triggerLocation,
      },
    };

    const interestType = machines.some((m) => m.name === interest)
      ? "machine"
      : products.some((p) => p.name === interest)
      ? "product"
      : "custom";

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unknown error");

      submittedRef.current = true;
      setStatus("success");
      trackLeadConversion({
        interest: interest || "General Enquiry",
        interest_type: interestType,
        trigger_location: triggerLocation,
        time_to_convert_ms: Math.max(0, Date.now() - openedAtRef.current),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setErrorMsg(msg);
      setStatus("error");
      trackEvent("quote_form_error", {
        error_message: msg.slice(0, 100),
        trigger_location: triggerLocation,
      });
    }
  }

  const inputClass =
    "w-full bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] text-slate-900 dark:text-white text-sm px-4 py-3 placeholder-slate-500 dark:placeholder-gray-500 focus:outline-none focus:border-blue-600 transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm"
          onClick={() => closeModal("backdrop")}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          aria-describedby="quote-modal-desc"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative flex flex-col bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937] w-full max-w-xl max-h-[92dvh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7 pb-4 sm:pb-5 border-b border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#0A0A0A]">
              <div>
                <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                  Get in Touch
                </span>
                <h2
                  id="quote-modal-title"
                  className="font-display text-3xl sm:text-4xl text-slate-900 dark:text-white mt-1"
                >
                  REQUEST A QUOTE
                </h2>
                <p id="quote-modal-desc" className="sr-only">
                  Submit your roll forming machine or custom metal section requirements to Sedvik Industries in Bangalore.
                </p>
              </div>
              <button
                type="button"
                onClick={() => closeModal("close_button")}
                className="text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white w-9 h-9 flex-shrink-0 flex items-center justify-center border border-slate-200 dark:border-[#1F2937] hover:border-slate-400 dark:hover:border-gray-500 transition-colors text-xl"
                aria-label="Close quote modal"
              >
                ×
              </button>
            </div>

            {status === "success" ? (
              <div className="px-5 sm:px-8 py-10 sm:py-12 text-center overflow-y-auto flex-1" role="status" aria-live="polite">
                <div className="w-14 h-14 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-7 h-7 text-blue-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-slate-900 dark:text-white mb-3">
                  QUOTE SENT
                </h3>
                <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed mb-8">
                  Your enquiry has been sent to{" "}
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    sedvikind@gmail.com
                  </span>
                  .<br />
                  Our engineering team in Bangalore will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => closeModal("success_done")}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-3 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-5 sm:px-8 py-5 sm:py-6 space-y-4 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                      htmlFor="quote-name"
                    >
                      Full Name <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      ref={firstInput}
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      onFocus={() => handleFieldFocus("name")}
                      onBlur={(e) => handleFieldBlur("name", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                      htmlFor="quote-company"
                    >
                      Company
                    </label>
                    <input
                      id="quote-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Company name"
                      onFocus={() => handleFieldFocus("company")}
                      onBlur={(e) => handleFieldBlur("company", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                      htmlFor="quote-email"
                    >
                      Email <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      onFocus={() => handleFieldFocus("email")}
                      onBlur={(e) => handleFieldBlur("email", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                      htmlFor="quote-phone"
                    >
                      Phone
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 XXXXX XXXXX"
                      onFocus={() => handleFieldFocus("phone")}
                      onBlur={(e) => handleFieldBlur("phone", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                    htmlFor="quote-machine"
                  >
                    Machine / Product Interest
                  </label>
                  <select
                    id="quote-machine"
                    name="machine"
                    value={selectedInterest}
                    onChange={(e) => {
                      setSelectedInterest(e.target.value);
                      handleFieldBlur("interest", e.target.value);
                    }}
                    onFocus={() => handleFieldFocus("interest")}
                    className={inputClass + " cursor-pointer pr-10 truncate"}
                  >
                    <option value="">Select a machine or product</option>
                    <optgroup label="Roll Forming Machines">
                      {machines.map((m) => (
                        <option key={m.slug} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Roll Formed Products & Sections">
                      {products.map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </optgroup>
                    <option value="Custom Roll Tooling / Other">
                      Custom Roll Tooling / Other
                    </option>
                  </select>
                </div>

                {/* CAD / Profile Drawing Attachment */}
                <div>
                  <label
                    className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                    htmlFor="quote-drawing"
                  >
                    Profile Drawing (Optional - PDF, DWG, DXF, STEP, Image, max 5 MB)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      ref={fileInputRef}
                      id="quote-drawing"
                      name="drawing"
                      type="file"
                      accept=".pdf,.dwg,.dxf,.step,.stp,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="block w-full text-xs text-slate-600 dark:text-gray-300 file:mr-3 file:py-2.5 file:px-4 file:border file:border-slate-300 dark:file:border-[#1F2937] file:text-xs file:font-bold file:uppercase file:tracking-wider file:bg-slate-100 dark:file:bg-[#111827] file:text-slate-800 dark:file:text-white hover:file:border-blue-600 cursor-pointer"
                    />
                    {drawingFile && (
                      <button
                        type="button"
                        onClick={() => {
                          setDrawingFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = "";
                        }}
                        className="text-xs text-slate-500 hover:text-red-500 whitespace-nowrap"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  {drawingFile && (
                    <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mt-1.5">
                      Attached: {drawingFile.name} ({Math.max(1, Math.round(drawingFile.size / 1024))} KB)
                    </p>
                  )}
                  {fileError && (
                    <p role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1.5">
                      {fileError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mb-2"
                    htmlFor="quote-message"
                  >
                    Requirements <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    required
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Describe your profile, material (MS/SS/GI), thickness, output speed, or any other details..."
                    onFocus={() => handleFieldFocus("message")}
                    onBlur={(e) => handleFieldBlur("message", e.target.value)}
                    className={inputClass + " resize-none"}
                  />
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="text-red-600 dark:text-red-400 text-sm border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 px-4 py-3"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 pb-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold text-sm tracking-widest uppercase py-4 transition-colors duration-200 flex items-center justify-center gap-3"
                  >
                    {status === "sending" ? (
                      <>
                        <svg
                          className="animate-spin w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      "Submit Enquiry"
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
