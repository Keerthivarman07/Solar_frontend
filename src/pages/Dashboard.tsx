import { Zap, Battery, Sun, TrendingUp, AlertCircle, Loader2 } from "lucide-react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { EnergyChart } from "@/components/dashboard/EnergyChart";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { useLanguage } from "@/contexts/LanguageContext";
import { useDashboardData } from "@/hooks/useDashboardData";

const Dashboard = () => {
  const { t } = useLanguage();
  const { data, isLoading, error } = useDashboardData();

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex bg-background">
        <DashboardSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Loading dashboard data...</p>
          </div>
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
          <div className="text-center space-y-4 max-w-md">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
            <h2 className="text-2xl font-bold">Unable to Load Data</h2>
            <p className="text-muted-foreground">
              {error instanceof Error ? error.message : "Failed to fetch dashboard data"}
            </p>
            <p className="text-sm text-muted-foreground">
              Make sure the backend is running and ESP32 has sent sensor data.
            </p>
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
            <p className="text-muted-foreground">No sensor data available yet</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate derived values
  const efficiencyTrend = data.efficiency > 80 ? { value: 5, isPositive: true } : { value: 3, isPositive: false };

  return (
    <div className="min-h-screen flex bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-auto p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Current Power"
              value={data.actualPower.toFixed(0)}
              unit="W"
              subtitle={t('real_time_power')}
              icon={<Zap className="h-6 w-6 text-primary-foreground" />}
              trend={efficiencyTrend}
              variant="primary"
              className="animate-fade-in"
            />
            <StatCard
              title="Voltage"
              value={data.voltage.toFixed(1)}
              unit="V"
              subtitle="DC Voltage"
              icon={<Sun className="h-6 w-6 text-accent-foreground" />}
              variant="accent"
              className="animate-fade-in"
              style={{ animationDelay: "0.1s" } as React.CSSProperties}
            />
            <StatCard
              title="Current"
              value={data.current.toFixed(1)}
              unit="A"
              subtitle="DC Current"
              icon={<Battery className="h-6 w-6 text-foreground" />}
              variant="default"
              className="animate-fade-in"
              style={{ animationDelay: "0.2s" } as React.CSSProperties}
            />
            <StatCard
              title="Efficiency"
              value={data.efficiency.toFixed(0)}
              unit="%"
              subtitle={`${data.status === 'optimal' ? 'Optimal' : 'Action Required'}`}
              icon={<TrendingUp className="h-6 w-6 text-foreground" />}
              trend={efficiencyTrend}
              variant="default"
              className="animate-fade-in"
              style={{ animationDelay: "0.3s" } as React.CSSProperties}
            />
          </div>

          {/* Live Sensor Readings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <h4 className="text-sm text-muted-foreground mb-2">Temperature</h4>
              <p className="text-3xl font-bold">{data.temperature.toFixed(1)}°C</p>
            </div>
            <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <h4 className="text-sm text-muted-foreground mb-2">Light Intensity</h4>
              <p className="text-3xl font-bold">{Math.round(data.lux)} lux</p>
            </div>
            <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <h4 className="text-sm text-muted-foreground mb-2">Dust Index</h4>
              <p className="text-3xl font-bold">{data.dustIndex.toFixed(1)}%</p>
              <p className="text-xs text-muted-foreground mt-1">
                {data.dustIndex > 30 ? 'Cleaning recommended' : 'Clean'}
              </p>
            </div>
          </div>

          {/* AI Insights */}
          {data.aiInsights && (
            <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.8s" }}>
              <AIInsights data={data.aiInsights} />
            </div>
          )}


          {/* 7-Day Energy Trend */}
          <div className="animate-fade-in" style={{ animationDelay: "0.9s" }}>
            <EnergyChart weeklyTrend={data.weeklyTrend} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
