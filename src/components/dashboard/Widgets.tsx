import { Leaf, DollarSign, CloudSun, Battery } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface WeatherWidgetProps {
  weather?: any;
}

export const WeatherWidget = ({ weather }: WeatherWidgetProps) => {
  const { t } = useLanguage();

  // Use actual weather data if available
  const temp = weather?.temperature?.toFixed(0) || "24";
  const humidity = weather?.humidity || 65;
  const cloudCover = weather?.clouds || 30;
  const condition = weather?.weather_main || "Partly Cloudy";

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">
          {t('weather_forecast')}
        </h3>
        <div className="flex flex-col items-end gap-1">
          <span className="text-sm text-muted-foreground">Chennai, India</span>
          {weather && (
            <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded border border-primary/30">
              Live Data
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="h-16 w-16 gradient-sun rounded-2xl flex items-center justify-center glow-accent">
            <CloudSun className="h-8 w-8 text-accent-foreground" />
          </div>
          <div>
            <div className="font-display text-4xl font-bold text-foreground">{temp}°</div>
            <div className="text-sm text-muted-foreground">{condition}</div>
          </div>
        </div>

        <div className="h-16 w-px bg-border" />

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Humidity:</span>
            <span className="text-primary font-medium">{humidity}%</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Cloud Cover:</span>
            <span className="text-accent font-medium">{cloudCover}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { day: t('tomorrow'), temp: `${parseInt(temp) + 2}°`, icon: "☀️", production: "+12%" },
          { day: t('wednesday'), temp: `${parseInt(temp) - 2}°`, icon: "⛅", production: "-5%" },
          { day: t('thursday'), temp: `${parseInt(temp) + 1}°`, icon: "☀️", production: "+8%" },
        ].map((forecast) => (
          <div
            key={forecast.day}
            className="bg-secondary/50 rounded-xl p-3 text-center"
          >
            <div className="text-xs text-muted-foreground mb-1">{forecast.day}</div>
            <div className="text-2xl mb-1">{forecast.icon}</div>
            <div className="text-sm font-medium text-foreground">{forecast.temp}</div>
            <div className={`text-xs ${forecast.production.startsWith("+") ? "text-primary" : "text-accent"}`}>
              {forecast.production}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface QuickStatsProps {
  efficiencyDrop?: number;
  dustIndex?: number;
}

export const QuickStats = ({ efficiencyDrop = 0, dustIndex = 0 }: QuickStatsProps) => {
  const { t } = useLanguage();

  // Calculate dust impact on power
  const dustPowerLoss = (dustIndex * 0.5).toFixed(1); // Rough estimation

  const stats = [
    {
      icon: Leaf,
      label: "Efficiency Drop",
      value: `${efficiencyDrop.toFixed(1)}%`,
      change: efficiencyDrop > 15 ? "High" : "Normal",
      positive: efficiencyDrop < 15,
    },
    {
      icon: DollarSign,
      label: "Dust Impact",
      value: `${dustIndex.toFixed(0)}%`,
      change: dustIndex > 30 ? "Clean Now" : "Good",
      positive: dustIndex < 30,
    },
    {
      icon: Battery,
      label: "Power Loss (Dust)",
      value: `${dustPowerLoss}%`,
      change: dustIndex > 30 ? "Action Needed" : "Minimal",
      positive: dustIndex < 30,
    },
  ];

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4">
        {t('quick_stats')}
      </h3>

      <div className="space-y-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between p-3 bg-secondary/50 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg gradient-solar flex items-center justify-center">
                <stat.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="font-display text-lg font-bold text-foreground">
                  {stat.value}
                </div>
              </div>
            </div>
            <div className={`text-sm font-medium ${stat.positive ? "text-primary" : "text-destructive"}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
