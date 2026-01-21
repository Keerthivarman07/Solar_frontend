import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
    HelpCircle,
    Smartphone,
    AlertTriangle,
    BarChart3,
    Zap,
    Sun,
    Settings,
    Mail,
    Phone,
    MessageSquare
} from "lucide-react";

const Help = () => {
    const faqs = [
        {
            question: "How do I interpret the efficiency percentage?",
            answer: "Efficiency shows how well your solar panel is converting sunlight into electricity. 85-95% is excellent, 70-85% is good but may need cleaning, below 70% indicates issues requiring attention."
        },
        {
            question: "What causes dust accumulation alerts?",
            answer: "Dust index above 30% triggers warnings, above 50% triggers critical alerts. Regular cleaning is recommended when dust exceeds 35-40% to maintain optimal performance."
        },
        {
            question: "How does the AI defect detection work?",
            answer: "Upload panel images to detect cracks, hotspots, and physical damage using YOLO AI model. Red bounding boxes highlight defects with confidence scores."
        },
        {
            question: "When will I receive SMS alerts?",
            answer: "SMS are sent for critical issues only: dust >50%, efficiency drop >25%, or defects detected. Alerts are rate-limited to once per 30 minutes per issue type."
        },
        {
            question: "What is the expected efficiency?",
            answer: "Expected efficiency is calculated based on weather conditions (sunlight, clouds, temperature). It shows the theoretical maximum your panel should achieve in current conditions."
        }
    ];

    const features = [
        {
            icon: BarChart3,
            title: "Real-Time Monitoring",
            description: "View live power output, voltage, current, and efficiency metrics updated every 5 seconds from your ESP32 sensor system."
        },
        {
            icon: AlertTriangle,
            title: "AI-Powered Insights",
            description: "Get intelligent recommendations based on sensor data analysis, including alerts for dust, temperature, and performance issues."
        },
        {
            icon: Smartphone,
            title: "SMS Notifications",
            description: "Receive instant text alerts for critical issues like severe dust accumulation or defect detections via Twilio integration."
        },
        {
            icon: Sun,
            title: "Weather Integration",
            description: "Real-time weather data helps calculate expected performance and distinguishes between weather-related and system issues."
        },
        {
            icon: Zap,
            title: "Defect Detection",
            description: "Upload panel images to detect cracks, hotspots, and damage using advanced YOLO object detection model."
        },
        {
            icon: Settings,
            title: "Automated Tracking",
            description: "Sun tracking servo dynamically adjusts panel angle for maximum sunlight exposure throughout the day."
        }
    ];

    const troubleshooting = [
        {
            issue: "Dashboard showing 'No sensor data yet'",
            solution: "Ensure ESP32 is powered on, connected to WiFi, and sending data to the backend API endpoint. Check Django server logs for incoming data."
        },
        {
            issue: "AI Insights not appearing",
            solution: "Refresh the browser. Check that the backend is running and the dashboard API is returning aiInsights data in the response."
        },
        {
            issue: "Defect detection failing",
            solution: "Verify Roboflow API credentials or check that the local YOLO model (best.pt) is in the correct directory. See Django console for error messages."
        },
        {
            issue: "SMS not being received",
            solution: "Verify Twilio credentials in sms_alerts.py. For trial accounts, ensure recipient number is verified in Twilio console. Check Account SID starts with 'AC'."
        },
        {
            issue: "Low efficiency despite good weather",
            solution: "Check dust index - cleaning may be needed. Inspect temperature sensor (high temps reduce efficiency). Verify panel connections and inverter status."
        }
    ];

    return (
        <div className="min-h-screen flex bg-background">
            <DashboardSidebar />

            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardHeader />

                <main className="flex-1 overflow-auto p-8">
                    <div className="max-w-6xl mx-auto">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <HelpCircle className="h-10 w-10 text-primary" />
                                <h1 className="text-4xl font-bold">Help & Documentation</h1>
                            </div>
                            <p className="text-lg text-muted-foreground">
                                Everything you need to know about your Solar Panel Monitoring System
                            </p>
                        </div>

                        {/* Quick Start */}
                        <div className="glass rounded-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-4">🚀 Quick Start Guide</h2>
                            <div className="space-y-4">
                                <div className="border-l-4 border-primary pl-4">
                                    <h3 className="font-semibold text-lg mb-2">1. Dashboard Overview</h3>
                                    <p className="text-muted-foreground">
                                        Monitor real-time power output, efficiency, and sensor readings. AI insights provide recommendations based on your system's performance.
                                    </p>
                                </div>
                                <div className="border-l-4 border-accent pl-4">
                                    <h3 className="font-semibold text-lg mb-2">2. Defect Detection</h3>
                                    <p className="text-muted-foreground">
                                        Upload panel images to detect cracks, hotspots, and damage. AI draws bounding boxes around detected defects with confidence scores.
                                    </p>
                                </div>
                                <div className="border-l-4 border-blue-500 pl-4">
                                    <h3 className="font-semibold text-lg mb-2">3. Analytics</h3>
                                    <p className="text-muted-foreground">
                                        View 7-day performance trends, weather forecasts, and historical efficiency data to optimize your system.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-6">✨ Key Features</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {features.map((feature, index) => (
                                    <div key={index} className="glass rounded-xl p-6 hover:shadow-lg transition-shadow">
                                        <feature.icon className="h-12 w-12 text-primary mb-4" />
                                        <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQs */}
                        <div className="glass rounded-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6">❓ Frequently Asked Questions</h2>
                            <div className="space-y-6">
                                {faqs.map((faq, index) => (
                                    <div key={index} className="border-b border-border pb-6 last:border-0">
                                        <h3 className="font-semibold text-lg mb-3 flex items-start gap-2">
                                            <span className="text-primary">Q:</span>
                                            {faq.question}
                                        </h3>
                                        <p className="text-muted-foreground pl-6">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Troubleshooting */}
                        <div className="glass rounded-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6">🔧 Troubleshooting</h2>
                            <div className="space-y-6">
                                {troubleshooting.map((item, index) => (
                                    <div key={index} className="bg-secondary/50 rounded-xl p-6">
                                        <h3 className="font-semibold text-lg mb-3 text-destructive flex items-center gap-2">
                                            <AlertTriangle className="h-5 w-5" />
                                            {item.issue}
                                        </h3>
                                        <p className="text-muted-foreground">
                                            <span className="font-semibold text-primary">Solution:</span> {item.solution}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sensor Data Explanation */}
                        <div className="glass rounded-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6">📊 Understanding Sensor Data</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold mb-2">Power (W)</h3>
                                        <p className="text-sm text-muted-foreground">Current electricity generation in Watts. Varies with sunlight intensity and panel condition.</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-2">Voltage (V)</h3>
                                        <p className="text-sm text-muted-foreground">Electrical potential. Should be stable around rated voltage (typically 12V or 18V for small panels).</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-2">Current (A)</h3>
                                        <p className="text-sm text-muted-foreground">Flow of electricity. Higher values indicate better performance. Power = Voltage × Current.</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold mb-2">Efficiency (%)</h3>
                                        <p className="text-sm text-muted-foreground">Percentage of sunlight converted to electricity. Drops with dust, temperature, and damage.</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-2">Lux (Light Intensity)</h3>
                                        <p className="text-sm text-muted-foreground">Ambient light level. Direct sunlight: 30,000-100,000 lux. Overcast: 1,000-10,000 lux.</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-2">Dust Index (%)</h3>
                                        <p className="text-sm text-muted-foreground">Estimated dust accumulation. {'>'} 30% yellow alert, {'>'} 50% critical - cleaning required.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Support */}
                        <div className="glass rounded-2xl p-8">
                            <h2 className="text-2xl font-bold mb-6">💬 Need More Help?</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center p-6 bg-secondary/50 rounded-xl">
                                    <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                                    <h3 className="font-semibold mb-2">Email Support</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Get help via email</p>
                                    <a href="mailto:keerthivarman010@gmail.com" className="text-primary hover:underline">
                                        keerthivarman010@gmail.com
                                    </a>
                                </div>
                                <div className="text-center p-6 bg-secondary/50 rounded-xl">
                                    <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                                    <h3 className="font-semibold mb-2">Documentation</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Read full docs</p>
                                    <a href="#" className="text-primary hover:underline">
                                        View Documentation
                                    </a>
                                </div>
                                <div className="text-center p-6 bg-secondary/50 rounded-xl">
                                    <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                                    <h3 className="font-semibold mb-2">Phone Support</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Call us directly</p>
                                    <a href="tel:+919629131830" className="text-primary hover:underline">
                                        +91 96291 31830
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Help;
