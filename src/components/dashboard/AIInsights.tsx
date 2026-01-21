import { AlertTriangle, CheckCircle, Info, XCircle, Lightbulb, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Insight {
    type: string;
    title: string;
    message: string;
    icon: string;
}

interface Alert {
    type: string;
    title: string;
    message: string;
    severity: string;
    icon: string;
}

interface AIInsightsData {
    insights: Insight[];
    alerts: Alert[];
    recommendations: string[];
    summary: {
        totalInsights: number;
        totalAlerts: number;
        overallHealth: string;
        priorityActions: number;
    };
}

interface AIInsightsProps {
    data: AIInsightsData;
}

const getHealthColor = (health: string) => {
    switch (health) {
        case 'excellent':
            return 'text-primary';
        case 'good':
            return 'text-blue-500';
        case 'needs_attention':
            return 'text-accent';
        default:
            return 'text-muted-foreground';
    }
};

const getHealthBg = (health: string) => {
    switch (health) {
        case 'excellent':
            return 'bg-primary/20';
        case 'good':
            return 'bg-blue-500/20';
        case 'needs_attention':
            return 'bg-accent/20';
        default:
            return 'bg-muted';
    }
};

const getAlertStyles = (severity: string) => {
    switch (severity) {
        case 'high':
            return {
                bg: 'bg-destructive/10 border-destructive/30',
                text: 'text-destructive',
                icon: AlertCircle
            };
        case 'medium':
            return {
                bg: 'bg-accent/10 border-accent/30',
                text: 'text-accent',
                icon: AlertTriangle
            };
        default:
            return {
                bg: 'bg-blue-500/10 border-blue-500/30',
                text: 'text-blue-500',
                icon: Info
            };
    }
};

const getInsightIcon = (type: string) => {
    switch (type) {
        case 'success':
            return { Icon: CheckCircle, color: 'text-primary' };
        case 'warning':
            return { Icon: AlertTriangle, color: 'text-accent' };
        case 'info':
            return { Icon: Info, color: 'text-blue-500' };
        default:
            return { Icon: Info, color: 'text-muted-foreground' };
    }
};

export const AIInsights = ({ data }: AIInsightsProps) => {
    const { insights, alerts, recommendations, summary } = data;

    return (
        <div className="space-y-6">
            {/* Summary Card */}
            <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">AI Insights</h2>
                    <div className={cn("px-3 py-1 rounded-full text-sm font-medium capitalize", getHealthBg(summary.overallHealth), getHealthColor(summary.overallHealth))}>
                        {summary.overallHealth.replace('_', ' ')}
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{summary.totalInsights}</p>
                        <p className="text-sm text-muted-foreground">Insights</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-accent">{summary.totalAlerts}</p>
                        <p className="text-sm text-muted-foreground">Alerts</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-destructive">{summary.priorityActions}</p>
                        <p className="text-sm text-muted-foreground">Priority</p>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            {alerts.length > 0 && (
                <div className="glass rounded-2xl p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-accent" />
                        Active Alerts
                    </h3>
                    <div className="space-y-3">
                        {alerts.map((alert, index) => {
                            const alertStyle = getAlertStyles(alert.severity);
                            const AlertIcon = alertStyle.icon;

                            return (
                                <div
                                    key={index}
                                    className={cn("p-4 rounded-xl border", alertStyle.bg)}
                                >
                                    <div className="flex items-start gap-3">
                                        <AlertIcon className={cn("h-5 w-5 flex-shrink-0 mt-0.5", alertStyle.text)} />
                                        <div className="flex-1">
                                            <p className={cn("font-semibold mb-1", alertStyle.text)}>
                                                {alert.title}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {alert.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Insights */}
            {insights.length > 0 && (
                <div className="glass rounded-2xl p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-500" />
                        System Insights
                    </h3>
                    <div className="space-y-3">
                        {insights.map((insight, index) => {
                            const { Icon, color } = getInsightIcon(insight.type);

                            return (
                                <div
                                    key={index}
                                    className="p-4 rounded-xl border border-border/50 hover:bg-secondary/50 transition-colors"
                                >
                                    <div className="flex items-start gap-3">
                                        <Icon className={cn("h-5 w-5 flex-shrink-0 mt-0.5", color)} />
                                        <div className="flex-1">
                                            <p className="font-semibold mb-1">{insight.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {insight.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Recommendations */}
            {recommendations.length > 0 && (
                <div className="glass rounded-2xl p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-accent" />
                        Recommendations
                    </h3>
                    <div className="space-y-2">
                        {recommendations.map((recommendation, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                            >
                                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs font-bold text-accent">{index + 1}</span>
                                </div>
                                <p className="text-sm text-foreground flex-1">{recommendation}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
