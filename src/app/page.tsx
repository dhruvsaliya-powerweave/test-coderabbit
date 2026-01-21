import UserForm from "@/components/UserForm";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          User Registration Form
        </h1>
        <UserForm />
      </div>
    </main>
  );
}
