import { ReactNode } from "react";

export default function PageContainer({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 text-gray-900 flex">
      <div className="flex-1 max-w-5xl mx-auto px-4 py-4">
        <div className="h-full  rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 p-6">
          {children}
        </div>
      </div>
    </main>
  );
}
