"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/company";

export interface EnquiryFormProps {
  mode?: "contact" | "product";
  defaultCategory?: string;
  defaultGrade?: string;
  onSuccess?: () => void;
}

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  productCategory: string;
  requiredGrade: string;
  dimensions: string;
  quantity: string;
  message: string;
  website: string; // honeypot
}

export function EnquiryForm({
  mode = "contact",
  defaultCategory = "",
  defaultGrade = "",
  onSuccess,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    productCategory: defaultCategory,
    requiredGrade: defaultGrade,
    dimensions: "",
    quantity: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const selectedCategoryObj = PRODUCT_CATEGORIES.find(
    (c) => c.name === form.productCategory
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!form.phone.trim() || !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.productCategory.trim()) {
      nextErrors.productCategory = "Please select a product category.";
    }
    if (mode === "product" && !form.quantity.trim()) {
      nextErrors.quantity = "Please specify your required quantity.";
    }
    if (!form.message.trim() && mode === "contact") {
      nextErrors.message = "Please enter your requirements or message.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: mode,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerMessage(
          data.error ||
            "Unable to submit your enquiry right now. Please contact us directly by phone or email."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(
        data.message ||
          "Your business enquiry has been received. Our team will respond shortly."
      );
      if (onSuccess) onSuccess();
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting your enquiry. Please call +91 98652 81767 or email shreesteelscbe62@gmail.com."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
          <div>
            <h3 className="font-heading text-lg font-bold text-[#071B35]">
              Enquiry Submitted Successfully
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#172638]">
              {serverMessage}
            </p>
            {referenceId && (
              <p className="mt-3 inline-block bg-white px-3 py-1 text-xs font-semibold text-[#071B35] border border-emerald-200">
                Reference ID: {referenceId}
              </p>
            )}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setForm({
                    fullName: "",
                    companyName: "",
                    phone: "",
                    email: "",
                    productCategory: defaultCategory,
                    requiredGrade: defaultGrade,
                    dimensions: "",
                    quantity: "",
                    message: "",
                    website: "",
                  });
                }}
                className="text-sm font-semibold text-[#071B35] underline decoration-[#D9A52E] underline-offset-4 hover:text-[#0B2343]"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${mode}-fullName`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${mode}-fullName`}
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-companyName`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Company Name
          </label>
          <input
            id={`${mode}-companyName`}
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Your company / organization"
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${mode}-phone`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-email`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${mode}-productCategory`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Product Interested In <span className="text-red-600">*</span>
          </label>
          <select
            id={`${mode}-productCategory`}
            required
            value={form.productCategory}
            onChange={(e) =>
              setForm({
                ...form,
                productCategory: e.target.value,
                requiredGrade: "",
              })
            }
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          >
            <option value="">Select a product category</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="Customized Material Sourcing">
              Customized Material Sourcing
            </option>
            <option value="Import / Export Enquiry">
              Import / Export Enquiry
            </option>
          </select>
          {errors.productCategory && (
            <p className="mt-1 text-xs text-red-600">
              {errors.productCategory}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-quantity`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
          >
            Required Quantity {mode === "product" && <span className="text-red-600">*</span>}
          </label>
          <input
            id={`${mode}-quantity`}
            type="text"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="e.g., 10 MT / 25 Tons"
            className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
          />
          {errors.quantity && (
            <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>
          )}
        </div>
      </div>

      {mode === "product" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${mode}-requiredGrade`}
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
            >
              Required Grade / Type
            </label>
            {selectedCategoryObj ? (
              <select
                id={`${mode}-requiredGrade`}
                value={form.requiredGrade}
                onChange={(e) =>
                  setForm({ ...form, requiredGrade: e.target.value })
                }
                className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
              >
                <option value="">Select type / grade (optional)</option>
                <optgroup label="Types">
                  {selectedCategoryObj.types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </optgroup>
                {selectedCategoryObj.grades && (
                  <optgroup label="Grades & Specifications">
                    {selectedCategoryObj.grades.map((g) => (
                      <option key={g.name} value={g.name}>
                        {g.name}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            ) : (
              <input
                id={`${mode}-requiredGrade`}
                type="text"
                value={form.requiredGrade}
                onChange={(e) =>
                  setForm({ ...form, requiredGrade: e.target.value })
                }
                placeholder="Specify grade or standard"
                className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
              />
            )}
          </div>

          <div>
            <label
              htmlFor={`${mode}-dimensions`}
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
            >
              {selectedCategoryObj?.specificationsLabel ||
                "Required Thickness / Diameter"}
            </label>
            <input
              id={`${mode}-dimensions`}
              type="text"
              value={form.dimensions}
              onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
              placeholder={
                selectedCategoryObj?.specificationPlaceholder ||
                "Thickness, width, or diameter"
              }
              className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor={`${mode}-message`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071B35]"
        >
          {mode === "product"
            ? "Additional Specifications"
            : "Message / Requirements"}{" "}
          {mode === "contact" && <span className="text-red-600">*</span>}
        </label>
        <textarea
          id={`${mode}-message`}
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share required grades, thickness/diameter, delivery location, or sourcing requirements..."
          className="w-full border border-[#AEB8C4] bg-white px-3.5 py-2.5 text-sm text-[#172638] transition-colors focus:border-[#071B35] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 bg-[#D9A52E] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#071B35] shadow-sm transition-colors hover:bg-[#C29122] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>
              {mode === "product"
                ? "Submit Product Enquiry"
                : "Send Business Enquiry"}
            </span>
          </>
        )}
      </button>
    </form>
  );
}
