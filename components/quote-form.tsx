"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

const inputClass =
  "w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center gap-4 rounded-md border border-border bg-card p-8 md:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-semibold uppercase [font-stretch:115%]">
          Request received
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          {"Thanks for reaching out. We'll be in touch shortly with your personalized quote."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-md border border-border bg-card p-6 sm:grid-cols-2 md:p-10"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" required autoComplete="name" className={inputClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="phone" className="text-sm font-medium">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="vehicle" className="text-sm font-medium">
          Vehicle
        </label>
        <input
          id="vehicle"
          name="vehicle"
          placeholder="Year, make, model"
          required
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-sm font-medium">
          Service
        </label>
        <select id="service" name="service" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a service
          </option>
          <option>Interior Detailing</option>
          <option>Exterior Detailing</option>
          <option>Full Detail</option>
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="location" className="text-sm font-medium">
          Location
        </label>
        <input
          id="location"
          name="location"
          placeholder="City or neighborhood"
          autoComplete="address-level2"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium">
          Anything else we should know?
        </label>
        <textarea id="message" name="message" rows={4} className={`${inputClass} resize-none`} />
      </div>
      <button
        type="submit"
        className="rounded-md bg-primary px-6 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:col-span-2"
      >
        Request a Free Quote
      </button>
    </form>
  );
}
