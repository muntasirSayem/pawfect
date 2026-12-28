import { Suspense } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Suspense
        fallback={
          <div className="w-64 shrink-0 bg-[#29483C] dark:bg-gray-900" />
        }
      >
        <DashboardSidebar />
      </Suspense>

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-[#faf8ef] dark:bg-gray-950">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
