import { Button } from '@repo/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Welcome to Pickleball Hub</CardTitle>
          <CardDescription>
            Manage your pickleball sessions and communities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              This is the frontend of your full-stack application built with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Next.js 14 with App Router</li>
              <li>Tailwind CSS</li>
              <li>shadcn/ui components</li>
              <li>Turborepo</li>
            </ul>
            <Button className="mt-4">Get Started</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
