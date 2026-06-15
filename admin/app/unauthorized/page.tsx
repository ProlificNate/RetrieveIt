export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">403</h1>
        <p className="text-gray-600 mb-6">You don&apos;t have permission to access this page.</p>
        <a href="/sign-in" className="text-blue-600 hover:underline">Back to Sign In</a>
      </div>
    </div>
  );
}
