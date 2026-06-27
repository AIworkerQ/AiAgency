import { Suspense } from "react";
import AdminLoginPage from "./login-page";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <AdminLoginPage />
    </Suspense>
  );
}
