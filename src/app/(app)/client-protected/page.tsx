import { ClientGuard } from "@/components/auth/ClientGuard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ClientProtectedPage() {
  return (
    <ClientGuard>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">Client Guard Page</h1>
            <p className="text-sm text-slate-500">
              Uses a client-only guard with localStorage and a mock auth state.
            </p>
          </div>
          <Badge tone="warning">Client protected</Badge>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>You now have access to client-only content.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Replace this guard with your real auth context when ready.
          </CardContent>
        </Card>
      </div>
    </ClientGuard>
  );
}
