import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-slate-500">
            Protected by middleware. Sign in from the header to set the auth cookie.
          </p>
        </div>
        <Badge tone="success">Middleware protected</Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>Starter analytics and status summary.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600">
            <p>• Active users: 2,541</p>
            <p>• Conversion rate: 4.8%</p>
            <p>• Active experiments: 3</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Next steps</CardTitle>
            <CardDescription>Where to extend this template.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600">
            <p>• Replace auth mock with real provider.</p>
            <p>• Connect dashboards to your API.</p>
            <p>• Swap out tokens in tailwind.config.ts.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
