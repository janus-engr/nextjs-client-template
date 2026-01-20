import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ItemPageProps = {
  params: { id: string };
};

export default function ItemPage({ params }: ItemPageProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dynamic Item</CardTitle>
        <CardDescription>Route params example with App Router.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-slate-600">
        Item ID: <span className="font-semibold text-foreground">{params.id}</span>
      </CardContent>
    </Card>
  );
}
