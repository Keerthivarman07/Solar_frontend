// Simple translation service using browser's capabilities
// This is a lightweight approach that doesn't require external APIs

export type Language = 'en' | 'ta' | 'hi';

interface TranslationCache {
    [key: string]: {
        [lang: string]: string;
    };
}

// Cache for translated strings
const translationCache: TranslationCache = {};

// Basic translations for common UI terms
const baseTranslations: { [key: string]: { [key in Language]: string } } = {
    'dashboard': {
        en: 'Dashboard',
        ta: 'டாஷ்போர்டு',
        hi: 'डैशबोर्ड'
    },
    'defects': {
        en: 'Defects',
        ta: 'குறைபாடுகள்',
        hi: 'दोष'
    },
    'analytics': {
        en: 'Analytics',
        ta: 'பகுப்பாய்வு',
        hi: 'विश्लेषण'
    },
    'help': {
        en: 'Help',
        ta: 'உதவி',
        hi: 'सहायता'
    },
    'sign_out': {
        en: 'Sign Out',
        ta: 'வெளியேறு',
        hi: 'साइन आउट'
    },
    'welcome_back': {
        en: "Welcome back! Here's your solar system overview.",
        ta: 'மீண்டும் வருக! உங்கள் சூரிய ஆற்றல் அமைப்பின் கண்ணோட்டம் இங்கே.',
        hi: 'वापसी पर स्वागत है! यहाँ आपके सौर ऊर्जा प्रणाली का अवलोकन है।'
    },
    'search_placeholder': {
        en: 'Search...',
        ta: 'தேடுக...',
        hi: 'खोजें...'
    },
    'weather_forecast': {
        en: 'Weather & Forecast',
        ta: 'வானிலை மற்றும் முன்னறிவிப்பு',
        hi: 'मौसम और पूर्वानुमान'
    },
    'quick_stats': {
        en: 'Quick Stats',
        ta: 'விரைவு புள்ளிவிவரங்கள்',
        hi: 'त्वरित आँकड़े'
    },
    'real_time_power': {
        en: 'Real-time power',
        ta: 'நிகழ்நேர மின்சாரம்',
        hi: 'वास्तविक समय बिजली'
    },
    'tomorrow': {
        en: 'Tomorrow',
        ta: 'நாளை',
        hi: 'कल'
    },
    'wednesday': {
        en: 'Wednesday',
        ta: 'புதன்',
        hi: 'बुधवार'
    },
    'thursday': {
        en: 'Thursday',
        ta: 'வியாழன்',
        hi: 'गुरुवार'
    }
};

/**
 * Translate text using local dictionaries
 * This is fast and doesn't require API calls
 */
export const translateText = (text: string, targetLang: Language): string => {
    // Return original text if target is English
    if (targetLang === 'en') {
        return text;
    }

    // Check cache first
    const cacheKey = text.toLowerCase().trim();
    if (translationCache[cacheKey]?.[targetLang]) {
        return translationCache[cacheKey][targetLang];
    }

    // Check base translations
    if (baseTranslations[cacheKey]?.[targetLang]) {
        return baseTranslations[cacheKey][targetLang];
    }

    // If no translation found, return original text
    return text;
};

/**
 * Get translation function for a specific language
 */
export const getTranslator = (language: Language) => {
    return (key: string): string => {
        return translateText(key, language);
    };
};

/**
 * Add custom translations at runtime
 */
export const addTranslation = (key: string, translations: { [key in Language]?: string }) => {
    const cacheKey = key.toLowerCase().trim();
    if (!translationCache[cacheKey]) {
        translationCache[cacheKey] = {};
    }
    Object.entries(translations).forEach(([lang, text]) => {
        if (text) {
            translationCache[cacheKey][lang] = text;
        }
    });
};

/**
 * Translate all text content in a string
 */
export const translateContent = (content: string, targetLang: Language): string => {
    if (targetLang === 'en') return content;

    // Split by common delimiters and translate each part
    return content
        .split(/([.!?,;\s]+)/)
        .map(part => translateText(part, targetLang))
        .join('');
};

export default {
    translateText,
    getTranslator,
    addTranslation,
    translateContent
};
