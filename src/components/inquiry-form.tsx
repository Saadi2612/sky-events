"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitInquiry, type InquiryState } from "@/app/contact/actions";
import { budgetOptions, serviceOptions } from "@/lib/site";

const initial: InquiryState = { status: "idle" };

/* Inputs are hairline-underlined rather than boxed — boxes would fight the
   flat, ruled language used everywhere else on the site. */
const field =
  "w-full border-0 border-b border-rule bg-transparent py-md text-base text-ink placeholder:text-ink-35 focus:border-ink focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="eyebrow border border-ink px-lg py-md transition-colors duration-500 ease-[var(--ease-editorial)] hover:bg-ink hover:text-paper disabled:opacity-40"
    >
      {pending ? "Sending…" : "Send Inquiry"}
    </button>
  );
}

export function InquiryForm() {
  const [state, action] = useActionState(submitInquiry, initial);

  if (state.status === "success") {
    return (
      <div className="border-t border-ink pt-md" role="status">
        <p className="eyebrow text-ink-55">Sent</p>
        <p className="display mt-lg max-w-[20ch] text-2xl md:text-3xl">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-xl md:grid-cols-2">
      {/* Honeypot — visually and semantically out of the way. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="sr-only"
      />

      <Field
        label="Name"
        name="name"
        autoComplete="name"
        required
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.errors?.email}
      />
      <Field
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        required
        error={state.errors?.phone}
      />

      <div>
        <label htmlFor="service" className="eyebrow text-ink-55">
          Service <span aria-hidden>*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          aria-invalid={state.errors?.service ? true : undefined}
          className={field}
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <FieldError message={state.errors?.service} />
      </div>

      <div>
        <label htmlFor="budget" className="eyebrow text-ink-55">
          Budget range
        </label>
        <select
          id="budget"
          name="budget"
          defaultValue="Undisclosed"
          className={field}
        >
          {budgetOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <FieldError message={state.errors?.budget} />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="message" className="eyebrow text-ink-55">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Date, venue, guest count, and the idea so far."
          className={`${field} resize-none`}
        />
        <FieldError message={state.errors?.message} />
      </div>

      <div className="md:col-span-2 flex flex-wrap items-center gap-lg">
        <Submit />
        {state.status === "error" && state.message ? (
          <p role="alert" className="text-sm text-ink-80">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow text-ink-55">
        {label} {required ? <span aria-hidden>*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={field}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-sm text-xs text-ink-80">
      {message}
    </p>
  );
}
