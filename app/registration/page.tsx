import { RegistrationForm } from "@/components/registration-form"

export default function Home() {
  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Online Registration Portal
          </h1>
          <p className="text-muted-foreground">
            Complete your application by filling out all required information below
          </p>
        </header>
        
        <RegistrationForm />
        
        <footer className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            Need help? Contact us at{" "}
            <a href="mailto:support@example.com" className="text-primary hover:underline">
              support@example.com
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}
