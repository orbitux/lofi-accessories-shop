import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardWelcome from "@/components/dashboard/DashboardWelcome";
import RecentOrders from "@/components/dashboard/RecentOrders";

export default function Dashboard() {
    return (
        <main className="space-y-6">
            <DashboardWelcome />
            <DashboardStats />
            <RecentOrders />
        </main>
    )
} 