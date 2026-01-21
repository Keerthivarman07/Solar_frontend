import React, { createContext, useContext, useState, ReactNode } from 'react';
import { getTranslator, addTranslation, type Language } from '@/services/translation';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

// Extended translations that aren't in the base service
const extendedTranslations = {
    // Dashboard
    'current_output': {
        en: 'Current Output',
        ta: 'தற்போதைய வெளியீடு',
        hi: 'वर्तमान आउटपुट'
    },
    'todays_production': {
        en: "Today's Production",
        ta: 'இன்றைய உற்பத்தி',
        hi: 'आज का उत्पादन'
    },
    'total_energy_generated': {
        en: 'Total energy generated',
        ta: 'மொத்த உற்பத்தி',
        hi: 'कुल ऊर्जा उत्पादन'
    },
    'battery_storage': {
        en: 'Battery Storage',
        ta: 'பேட்டரி சேமிப்பு',
        hi: 'बैटरी भंडारण'
    },
    'available': {
        en: 'available',
        ta: 'கிடைக்கக்கூடியது',
        hi: 'उपलब्ध'
    },
    'self_sufficiency': {
        en: 'Self-Sufficiency',
        ta: 'சுயச்சார்பு',
        hi: 'आत्मनिर्भरता'
    },
    'this_month': {
        en: 'This month',
        ta: 'இந்த மாதம்',
        hi: 'इस महीने'
    },
    'energy_flow': {
        en: 'Energy Flow',
        ta: 'ஆற்றல் ஓட்டம்',
        hi: 'ऊर्जा प्रवाह'
    },
    'todays_production_vs_consumption': {
        en: "Today's production vs consumption",
        ta: 'இன்றைய உற்பத்தி vs நுகர்வு',
        hi: 'आज का उत्पादन बनाम खपत'
    },
    'production': {
        en: 'Production',
        ta: 'உற்பத்தி',
        hi: 'उत्पादन'
    },
    'consumption': {
        en: 'Consumption',
        ta: 'நுகர்வு',
        hi: 'खपत'
    },
    'partly_cloudy': {
        en: 'Partly Cloudy',
        ta: 'பகுதி மேகமூட்டம்',
        hi: 'आंशिक रूप से बादल'
    },
    'solar_irradiance': {
        en: 'Solar Irradiance',
        ta: 'சூரிய கதிர்வீச்சு',
        hi: 'सौर विकिरण'
    },
    'uv_index': {
        en: 'UV Index',
        ta: 'UV குறியீடு',
        hi: 'यूवी सूचकांक'
    },
    'high': {
        en: 'High',
        ta: 'அதிகம்',
        hi: 'उच्च'
    },
    'savings_this_month': {
        en: 'Savings This Month',
        ta: 'இந்த மாத சேமிப்பு',
        hi: 'इस महीने की बचत'
    },
    'co2_offset': {
        en: 'CO₂ Offset',
        ta: 'CO₂ குறைப்பு',
        hi: 'CO₂ ऑफसेट'
    },
    'battery_level': {
        en: 'Battery Level',
        ta: 'பேட்டரி நிலை',
        hi: 'बैटरी स्तर'
    },
    'charging': {
        en: 'Charging',
        ta: 'சார்ஜ் ஆகிறது',
        hi: 'चार्ज हो रहा है'
    },
    'weather_api': {
        en: 'Weather API',
        ta: 'வானிலை API',
        hi: 'मौसम API'
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    // Add extended translations to the service when component mounts
    React.useEffect(() => {
        Object.entries(extendedTranslations).forEach(([key, translations]) => {
            addTranslation(key, translations);
        });
    }, []);

    // Get translator function for current language
    const t = (key: string) => {
        const translator = getTranslator(language);
        return translator(key);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export type { Language };
