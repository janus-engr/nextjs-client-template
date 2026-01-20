import { ContactForm } from "@/components/forms/ContactForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Forms & Validation</h1>
        <p className="text-sm text-slate-500">
          Zod-based client validation helper with reusable inputs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact form</CardTitle>
          <CardDescription>Example Zod schema with inline validation errors.</CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </div>
  );
}
