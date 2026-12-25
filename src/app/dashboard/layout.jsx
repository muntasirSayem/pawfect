import DashboardSidebar from "@/components/DashboardSidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <DashboardSidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-[#faf8ef]">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
