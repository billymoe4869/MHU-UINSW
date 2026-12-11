import Sidebar from "@/components/admin/Sidebar";
import AdminNotificationHost from "@/components/admin/AdminNotificationHost";

export default function LayoutDashboard({ children }) {
  return (
    <div className="min-h-dvh bg-[#EFF6FF] lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <Sidebar />
      <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {children}
      </main>
      <AdminNotificationHost />
    </div>
  );
}
