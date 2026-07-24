import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="bg-muted/40 flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">IAM Portal</CardTitle>

          <CardDescription>Identity & Access Management Platform</CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </main>
  );
}
