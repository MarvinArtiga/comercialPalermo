import { LoginForm } from "@/components/login-form"

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="Comercial Palermo Logo" className="w-32 h-32 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Comercial Palermo</h1>
          <p className="text-muted-foreground text-lg">Panel de Administración</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
