"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";
import { validateWithSchema } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email."),
  message: z.string().min(10, "Message must be at least 10 characters.")
});

type ContactValues = z.infer<typeof contactSchema>;

const initialValues: ContactValues = {
  name: "",
  email: "",
  message: ""
};

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactValues, value: string) => {
    setValues((prev: ContactValues) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateWithSchema(contactSchema, values);
    if (!result.success) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={values.name}
          onChange={(event) => handleChange("name", event.target.value)}
          placeholder="Ada Lovelace"
        />
        {errors.name && <p className="text-xs text-rose-500">{errors.name}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={values.email}
          onChange={(event) => handleChange("email", event.target.value)}
          placeholder="ada@analytics.io"
        />
        {errors.email && <p className="text-xs text-rose-500">{errors.email}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={values.message}
          onChange={(event) => handleChange("message", event.target.value)}
          placeholder="Tell us about your project..."
        />
        {errors.message && <p className="text-xs text-rose-500">{errors.message}</p>}
      </div>
      <Button type="submit">Submit</Button>
      {submitted && (
        <p className="text-sm text-emerald-600">Form submitted successfully.</p>
      )}
    </form>
  );
}
