import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{background:"linear-gradient(135deg,#012c5f 0%,#0796ee 100%)"}}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">RetrieveIt</h1>
          <p className="text-blue-200">Admin Dashboard</p>
        </div>
        <SignIn />
      </div>
    </div>
  );
}
