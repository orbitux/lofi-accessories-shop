import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }) {
    return (
        <ProtectedRoute>
            <div dir="rtl" className="flex min-h-screen bg-mauve-50">
                <DashboardSidebar />
                <div className="flex min-w-0 flex-1 flex-col">
                    <DashboardHeader />
                    <main className="w-full flex-1 p-4 md:p-8">
                        <div className="mx-auto w-full max-w-7xl">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}