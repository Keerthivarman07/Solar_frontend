import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { WeatherWidget } from "@/components/dashboard/Widgets";
import { useDashboardData } from "@/hooks/useDashboardData";
import { Loader2, AlertCircle } from "lucide-react";

const Analytics = () => {
    const { data, isLoading, error } = useDashboardData();

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex bg-background">
                <DashboardSidebar />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen flex bg-background">
                <DashboardSidebar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center space-y-4">
                        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
                        <p className="text-muted-foreground">Failed to load analytics data</p>
                    </div>
                </div>
            </div>
        );
    }

    // No data state
    if (!data) {
        return (
            <div className="min-h-screen flex bg-background">
                <DashboardSidebar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center space-y-4">
                        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto" />
                        <p className="text-muted-foreground">No analytics data available yet</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-background">
            <DashboardSidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardHeader />

                <main className="flex-1 overflow-auto p-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold mb-2">Analytics</h1>
                            <p className="text-muted-foreground">
                                Detailed analysis and historical performance data
                            </p>
                        </div>

                        {/* Weather Forecast Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4">Weather Forecast</h2>
                            <WeatherWidget weather={data.weather} />
                        </div>

                        
                    
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Analytics;
