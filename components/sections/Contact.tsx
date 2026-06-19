"use client";

import { useCallback, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Upload,
  X,
} from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  base64: string;
}

const MAX_FILE_SIZE = 4 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".dwg", ".dxf", ".step", ".stp"];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isValidExtension(filename: string): boolean {
  const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
  return ALLOWED_EXTENSIONS.includes(ext);
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [fileError, setFileError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList) return;
      setFileError("");
      const newFiles: UploadedFile[] = [];

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];

        if (!isValidExtension(file.name)) {
          setFileError(`Unsupported file: ${file.name}. Use PDF, PNG, JPG, DWG, DXF, STEP, or STP.`);
          continue;
        }

        if (file.size > MAX_FILE_SIZE) {
          setFileError(`${file.name} is larger than 4MB.`);
          continue;
        }

        if (files.length + newFiles.length >= 3) {
          setFileError("Maximum 3 files per request.");
          break;
        }

        newFiles.push({
          name: file.name,
          size: file.size,
          type: file.type,
          base64: await fileToBase64(file),
        });
      }

      setFiles((current) => [...current, ...newFiles]);
    },
    [files.length]
  );

  const removeFile = useCallback((index: number) => {
    setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setFileError("");
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    if (formData.get("website_url")) {
      setStatus("success");
      return;
    }

    const payload = {
      name: formData.get("name")?.toString().trim() || "",
      company: formData.get("company")?.toString().trim() || "",
      email: formData.get("email")?.toString().trim() || "",
      phone: formData.get("phone")?.toString().trim() || "",
      requirements: formData.get("requirements")?.toString().trim() || "",
      files: files.map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
        base64: file.base64,
      })),
    };

    if (!payload.name || !payload.requirements || (!payload.email && !payload.phone)) {
      setStatus("error");
      return;
    }

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      setFiles([]);
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#f4f6f8] px-4 py-16 sm:px-6 md:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1420px] gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="text-sm font-bold uppercase text-[#c84516]">Request a quote</p>
          <h2 id="contact-heading" className="mt-3 text-4xl font-black leading-none text-[#111317] md:text-6xl">
            Send the drawing. Get the job moving.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#3c4652]">
            Call for urgent repair work, send drawings on WhatsApp, or use the RFQ form
            for drawings, materials, quantities, and tolerances.
          </p>

          <div className="mt-8 grid gap-3">
            <a
              href="tel:+919318988252"
              className="flex items-center gap-4 rounded-md bg-[#111317] p-5 text-white transition hover:bg-[#c84516]"
            >
              <Phone size={22} aria-hidden="true" />
              <span>
                <span className="block text-xs font-bold uppercase text-white/70">Call workshop</span>
                <span className="block text-2xl font-black">+91 93189 88252</span>
              </span>
            </a>
            <a
              href="https://wa.me/919318988252?text=Hi%2C%20I%20need%20a%20quotation%20for%20custom%20machined%20parts."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-md border border-[#c7d0da] bg-white p-5 text-[#111317] transition hover:border-[#c84516] hover:text-[#c84516]"
            >
              <MessageSquare size={22} aria-hidden="true" />
              <span>
                <span className="block text-xs font-bold uppercase text-[#6b7684]">WhatsApp</span>
                <span className="block text-xl font-black">Send drawing or sample photo</span>
              </span>
            </a>
          </div>

          <div className="mt-8 grid gap-4 text-sm text-[#323b46]">
            <p className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#15548a]" aria-hidden="true" />
              Pinjore-Swarghat Road, Maluk Majara, Baddi, Himachal Pradesh 174101
            </p>
            <p className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-[#15548a]" aria-hidden="true" />
              Open daily, 9:00 AM to 9:00 PM
            </p>
            <a href="mailto:shivanshuy921@gmail.com" className="flex gap-3 transition hover:text-[#c84516]">
              <Mail size={18} className="mt-0.5 shrink-0 text-[#15548a]" aria-hidden="true" />
              shivanshuy921@gmail.com
            </a>
          </div>
        </div>

        <div className="rounded-md border border-[#d3d9e1] bg-white p-5 shadow-sm md:p-8">
          {status === "success" ? (
            <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
              <CheckCircle2 size={44} className="text-emerald-600" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-black text-[#111317]">Quote request received</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#4d5967]">
                PREMA will review the requirement and respond with pricing, lead time, or a
                clarification call.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-8 rounded-md border border-[#c7d0da] px-5 py-3 text-sm font-bold uppercase text-[#111317] transition hover:border-[#c84516] hover:text-[#c84516]"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
              <input
                type="text"
                name="website_url"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#111317]">
                  Your name *
                  <input
                    required
                    name="name"
                    type="text"
                    className="min-h-12 rounded-md border border-[#c7d0da] bg-[#f8fafc] px-4 text-sm font-medium outline-none transition focus:border-[#c84516]"
                    placeholder="Rajesh Kumar"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#111317]">
                  Company
                  <input
                    name="company"
                    type="text"
                    className="min-h-12 rounded-md border border-[#c7d0da] bg-[#f8fafc] px-4 text-sm font-medium outline-none transition focus:border-[#c84516]"
                    placeholder="ABC Packaging Pvt Ltd"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#111317]">
                  Phone or WhatsApp *
                  <input
                    name="phone"
                    type="tel"
                    className="min-h-12 rounded-md border border-[#c7d0da] bg-[#f8fafc] px-4 text-sm font-medium outline-none transition focus:border-[#c84516]"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#111317]">
                  Email
                  <input
                    name="email"
                    type="email"
                    className="min-h-12 rounded-md border border-[#c7d0da] bg-[#f8fafc] px-4 text-sm font-medium outline-none transition focus:border-[#c84516]"
                    placeholder="email@company.com"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-bold text-[#111317]">
                Component requirement *
                <textarea
                  required
                  name="requirements"
                  rows={5}
                  className="rounded-md border border-[#c7d0da] bg-[#f8fafc] px-4 py-3 text-sm font-medium outline-none transition focus:border-[#c84516]"
                  placeholder="Part name, material grade, dimensions, quantity, tolerance, machine model, urgency, or repair details."
                />
              </label>

              <div className="grid gap-2">
                <p className="text-sm font-bold text-[#111317]">Attach drawings or sample photos</p>
                <div
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    handleFiles(event.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") fileInputRef.current?.click();
                  }}
                  role="button"
                  tabIndex={0}
                  className={`grid min-h-32 cursor-pointer place-items-center rounded-md border border-dashed p-5 text-center transition ${
                    isDragging ? "border-[#c84516] bg-[#fff3ed]" : "border-[#b8c2ce] bg-[#f8fafc] hover:border-[#c84516]"
                  }`}
                >
                  <div>
                    <Upload className="mx-auto text-[#15548a]" size={24} aria-hidden="true" />
                    <p className="mt-3 text-sm font-bold text-[#111317]">Drop files here or browse</p>
                    <p className="mt-1 text-xs text-[#6b7684]">PDF, PNG, JPG, DWG, DXF, STEP, STP. Max 4MB each.</p>
                  </div>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.png,.jpg,.jpeg,.dwg,.dxf,.step,.stp"
                  className="hidden"
                  onChange={(event) => handleFiles(event.target.files)}
                />
              </div>

              {fileError && (
                <p className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                  <AlertCircle size={16} aria-hidden="true" />
                  {fileError}
                </p>
              )}

              {files.length > 0 && (
                <div className="grid gap-2">
                  {files.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-md border border-[#d3d9e1] bg-[#f8fafc] px-3 py-2"
                    >
                      <span className="min-w-0 truncate text-sm font-semibold text-[#323b46]">
                        {file.name} <span className="text-[#6b7684]">({formatFileSize(file.size)})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="shrink-0 rounded-sm p-2 text-[#6b7684] transition hover:bg-white hover:text-[#c84516]"
                        aria-label={`Remove ${file.name}`}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {status === "error" && (
                <p className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                  <AlertCircle size={16} aria-hidden="true" />
                  Add name, phone or email, and requirement. If submission fails, call directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#c84516] px-5 py-4 text-sm font-black uppercase text-white transition hover:bg-[#111317] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
                Request quote
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
