
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Paperclip,
  ShieldCheck,
} from "lucide-react";

const products = [
  "Website",
  "Mobile Application",
  "Payment System",
  "Customer Support",
  "Other",
];

export default function RegisterComplaint() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!supabase) {
      setError(
        "Supabase is not configured. Add environment variables in .env.local.",
      );
      return;
    }

    const form = new FormData(e.currentTarget);

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const description = String(form.get("description") || "").trim();
    const product = String(form.get("product") || "");

    if (!name || !email || !subject || !description || !product) {
      setError("Please fill in all required fields.");
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate description
    if (description.length < 20) {
      setError("Description must be at least 20 characters.");
      return;
    }

    setBusy(true);

    try {
      let attachment_path: string | null = null;

      // Optional attachment upload
      if (file) {
        if (file.size > 8 * 1024 * 1024) {
          throw new Error("Attachment must be 8 MB or smaller.");
        }

        if (
          ![
            "image/jpeg",
            "image/png",
            "image/webp",
            "application/pdf",
          ].includes(file.type)
        ) {
          throw new Error(
            "Only JPG, PNG, WEBP, or PDF attachments are allowed.",
          );
        }

        const path = `${Date.now()}-${crypto.randomUUID()}-${file.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_",
        )}`;

        const up = await supabase.storage
          .from("complaint-attachments")
          .upload(path, file, {
            contentType: file.type,
            upsert: false,
          });

        if (up.error) {
          throw up.error;
        }

        attachment_path = up.data.path;
      }

      // Complaint payload
      const payload = {
        customer_name: name,
        customer_email: email,
        subject,
        description,
        product,
        attachment_path,
        priority: "Medium",
        sentiment: "Neutral",
        ai_summary: `Complaint regarding ${product}: ${subject}. AI analysis placeholder.`,
      };

      // Insert complaint into Supabase
      const result = await supabase
        .from("complaints")
        .insert(payload)
        .select("id")
        .single();

      if (result.error) {
        throw result.error;
      }

      setMessage(
        `Complaint submitted successfully. Reference ID: ${result.data.id}`,
      );

      // Reset form
      e.currentTarget.reset();
      setFile(null);
    } catch (err: unknown) {
      console.error("FULL COMPLAINT SUBMISSION ERROR:", err);

      let errorMessage = "Submission failed. Please try again.";

      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === "object" && err !== null) {
        const supabaseError = err as {
          message?: string;
          details?: string;
          hint?: string;
          code?: string;
        };

        errorMessage =
          supabaseError.message ||
          supabaseError.details ||
          supabaseError.hint ||
          JSON.stringify(supabaseError);
      }

      setError(errorMessage);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="form-shell">
      <div className="form-top">
        <Link href="/complaints" className="back">
          <ArrowLeft size={17} />
          Complaint Management
        </Link>

        <span className="brand">
          <span className="brand-icon">C</span> CareDesk
        </span>
      </div>

      <section className="form-card">
        <div className="form-heading">
          <div className="eyebrow">CUSTOMER SUPPORT</div>
          <h1>Register a complaint</h1>
          <p>
            Tell us what went wrong. Our team will review your complaint as soon
            as possible.
          </p>
        </div>

        {message && (
          <div className="notice success">
            <CheckCircle2 size={20} />
            <span>{message}</span>
          </div>
        )}

        {error && <div className="notice error">{error}</div>}

        <form onSubmit={submit}>
          <div className="fields">
            <label>
              Customer name <span>*</span>
              <input
                name="name"
                placeholder="e.g. Ali Khan"
                required
                maxLength={120}
              />
            </label>

            <label>
              Email address <span>*</span>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>

            <label className="wide">
              Complaint subject <span>*</span>
              <input
                name="subject"
                placeholder="Briefly describe your issue"
                required
                maxLength={200}
              />
            </label>

            <label className="wide">
              Product / Service <span>*</span>
              <select name="product" defaultValue="" required>
                <option value="" disabled>
                  Select a product or service
                </option>

                {products.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="wide">
              Complaint description <span>*</span>
              <textarea
                name="description"
                placeholder="Describe what happened and how we can help (minimum 20 characters)..."
                required
                minLength={20}
                rows={6}
              />
              <small>Minimum 20 characters</small>
            </label>

            <label className="wide attachment-label">
              Attachment
              <small>Optional · JPG, PNG, WEBP or PDF · max 8 MB</small>

              <div className="file-box">
                <Paperclip size={18} />

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />

                {file && <span className="file-name">{file.name}</span>}
              </div>
            </label>
          </div>

          <div className="form-footer">
            <div className="privacy">
              <ShieldCheck size={17} />
              Please don&apos;t include passwords or sensitive information.
            </div>

            <button className="submit" disabled={busy}>
              {busy ? (
                <>
                  <Loader2 className="spin" size={17} />
                  Submitting...
                </>
              ) : (
                "Submit complaint"
              )}
            </button>
          </div>
        </form>
      </section>

      <footer>CareDesk · Customer Support Portal</footer>
    </main>
  );
}
