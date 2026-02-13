import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function InternationalizationPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/advanced-full-stack" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Advanced Full-Stack
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Internationalization (i18n)
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Implement multi-language support with routing, translations, and localization in Next.js.
          </p>
        </div>

        {/* i18n Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibent text-gray-900 dark:text-white mb-4">
            🌍 Internationalization Setup
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-2xl mb-2">🗺️</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Locale Routing</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                URL-based language detection and routing
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-2xl mb-2">📝</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Translations</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dynamic content translation and management
              </p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="text-2xl mb-2">📅</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Formatting</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dates, numbers, and currency localization
              </p>
            </div>
          </div>
        </div>

        {/* Next.js i18n Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Next.js i18n Configuration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">next.config.js Setup</h3>
          <CodeBlock 
            language="javascript"
            code={`// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    // Supported locales
    locales: ['en', 'es', 'fr', 'de', 'ja'],
    // Default locale
    defaultLocale: 'en',
    // Locale detection
    localeDetection: true,
    // Domain-based routing (optional)
    domains: [
      {
        domain: 'example.com',
        defaultLocale: 'en',
      },
      {
        domain: 'example.es',
        defaultLocale: 'es',
      },
    ],
  },
};

module.exports = nextConfig;`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">App Router i18n (Next.js 13+)</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/[locale]/layout.tsx
import { notFound } from 'next/navigation';

const locales = ['en', 'es', 'fr', 'de', 'ja'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Validate locale
  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <div className={locale === 'ar' ? 'rtl' : 'ltr'}>
          {children}
        </div>
      </body>
    </html>
  );
}

// Generate metadata for each locale
export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}) {
  const messages = await import(\`../../messages/\${locale}.json\`);
  
  return {
    title: messages.meta.title,
    description: messages.meta.description,
  };
}`}
          />
        </div>

        {/* Translation System */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            💬 Translation Management
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Translation Files Structure</h3>
          <CodeBlock 
            language="json"
            code={`// messages/en.json
{
  "meta": {
    "title": "My App",
    "description": "Welcome to my application"
  },
  "navigation": {
    "home": "Home",
    "about": "About",
    "contact": "Contact",
    "login": "Login",
    "logout": "Logout"
  },
  "common": {
    "loading": "Loading...",
    "error": "An error occurred",
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit"
  },
  "pages": {
    "home": {
      "title": "Welcome to Next.js",
      "subtitle": "The React Framework for Production",
      "cta": "Get Started"
    },
    "about": {
      "title": "About Us",
      "content": "We are a team of developers..."
    }
  },
  "forms": {
    "validation": {
      "required": "This field is required",
      "email": "Please enter a valid email",
      "minLength": "Minimum {count} characters required"
    }
  }
}

// messages/es.json
{
  "meta": {
    "title": "Mi Aplicación",
    "description": "Bienvenido a mi aplicación"
  },
  "navigation": {
    "home": "Inicio",
    "about": "Acerca de",
    "contact": "Contacto",
    "login": "Iniciar Sesión",
    "logout": "Cerrar Sesión"
  },
  // ... rest of translations
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Translation Hook</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/i18n.ts
import { useRouter } from 'next/router';
import { useMemo } from 'react';

export function useTranslations() {
  const { locale } = useRouter();
  
  const messages = useMemo(async () => {
    const msgs = await import(\`../messages/\${locale}.json\`);
    return msgs.default;
  }, [locale]);
  
  const t = (key: string, params?: Record<string, any>) => {
    const keys = key.split('.');
    let value = messages;
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    if (typeof value !== 'string') {
      return key; // Fallback to key if translation not found
    }
    
    // Replace parameters
    if (params) {
      return value.replace(/{(\w+)}/g, (match, paramKey) => {
        return params[paramKey] || match;
      });
    }
    
    return value;
  };
  
  return { t, locale };
}

// Server Component version
export async function getTranslations(locale: string) {
  const messages = await import(\`../messages/\${locale}.json\`);
  
  return {
    t: (key: string, params?: Record<string, any>) => {
      const keys = key.split('.');
      let value = messages.default;
      
      for (const k of keys) {
        value = value?.[k];
      }
      
      if (typeof value !== 'string') {
        return key;
      }
      
      if (params) {
        return value.replace(/{(\w+)}/g, (match, paramKey) => {
          return params[paramKey] || match;
        });
      }
      
      return value;
    },
    locale
  };
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Using Translations in Components</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/[locale]/page.tsx (Server Component)
import { getTranslations } from '@/lib/i18n';

export default async function HomePage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  const { t } = await getTranslations(locale);
  
  return (
    <div>
      <h1>{t('pages.home.title')}</h1>
      <p>{t('pages.home.subtitle')}</p>
      <button>{t('pages.home.cta')}</button>
    </div>
  );
}

// Client Component
'use client';
import { useTranslations } from '@/lib/i18n';

export default function Navigation() {
  const { t } = useTranslations();
  
  return (
    <nav>
      <Link href="/">{t('navigation.home')}</Link>
      <Link href="/about">{t('navigation.about')}</Link>
      <Link href="/contact">{t('navigation.contact')}</Link>
    </nav>
  );
}

// With parameters
export function ValidationMessage({ field, minLength }: { field: string; minLength: number }) {
  const { t } = useTranslations();
  
  return (
    <span className="error">
      {t('forms.validation.minLength', { count: minLength })}
    </span>
  );
}`}
          />
        </div>

        {/* Locale Switching */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Locale Switching
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Language Switcher Component</h3>
          <CodeBlock 
            language="tsx"
            code={`// components/LanguageSwitcher.tsx
'use client';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

const languages = {
  en: { name: 'English', flag: '🇺🇸' },
  es: { name: 'Español', flag: '🇪🇸' },
  fr: { name: 'Français', flag: '🇫🇷' },
  de: { name: 'Deutsch', flag: '🇩🇪' },
  ja: { name: '日本語', flag: '🇯🇵' },
};

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  const switchLocale = (locale: string) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '') || '/';
    const newPath = locale === 'en' ? pathWithoutLocale : \`/\${locale}\${pathWithoutLocale}\`;
    
    router.push(newPath);
    setIsOpen(false);
  };
  
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600"
      >
        <span>{languages[currentLocale]?.flag}</span>
        <span>{languages[currentLocale]?.name}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg z-50">
          {Object.entries(languages).map(([locale, { name, flag }]) => (
            <button
              key={locale}
              onClick={() => switchLocale(locale)}
              className={\`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2 \${
                locale === currentLocale ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }\`}
            >
              <span>{flag}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}`}
          />
        </div>

        {/* Formatting and RTL */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📅 Formatting & RTL Support
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Date and Number Formatting</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/formatters.ts
export function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatCurrency(amount: number, locale: string, currency: string = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatNumber(number: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(number);
}

export function formatRelativeTime(date: Date, locale: string): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diff = (date.getTime() - Date.now()) / 1000;
  
  if (Math.abs(diff) < 60) return rtf.format(Math.round(diff), 'second');
  if (Math.abs(diff) < 3600) return rtf.format(Math.round(diff / 60), 'minute');
  if (Math.abs(diff) < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
  return rtf.format(Math.round(diff / 86400), 'day');
}

// Usage in components
export function ProductCard({ product, locale }: { product: Product; locale: string }) {
  const currency = locale === 'en' ? 'USD' : locale === 'es' ? 'EUR' : 'USD';
  
  return (
    <div>
      <h3>{product.name}</h3>
      <p>{formatCurrency(product.price, locale, currency)}</p>
      <p>{formatDate(product.createdAt, locale)}</p>
      <p>{formatNumber(product.views, locale)} views</p>
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">RTL (Right-to-Left) Support</h3>
          <CodeBlock 
            language="css"
            code={`/* globals.css */
.rtl {
  direction: rtl;
}

.ltr {
  direction: ltr;
}

/* RTL-aware styles */
.margin-start {
  margin-inline-start: 1rem;
}

.margin-end {
  margin-inline-end: 1rem;
}

.text-start {
  text-align: start;
}

.text-end {
  text-align: end;
}

/* Tailwind CSS RTL plugin alternative */
.rtl .ml-4 {
  margin-left: 0;
  margin-right: 1rem;
}

.rtl .mr-4 {
  margin-right: 0;
  margin-left: 1rem;
}`}
          />

          <CodeBlock 
            language="tsx"
            code={`// lib/rtl.ts
const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

export function isRTL(locale: string): boolean {
  return RTL_LANGUAGES.includes(locale);
}

export function getDirection(locale: string): 'ltr' | 'rtl' {
  return isRTL(locale) ? 'rtl' : 'ltr';
}

// Component with RTL support
export function Card({ children, locale }: { children: React.ReactNode; locale: string }) {
  const direction = getDirection(locale);
  const isRTLLang = isRTL(locale);
  
  return (
    <div 
      className={\`
        p-4 border rounded-lg
        \${isRTLLang ? 'text-right' : 'text-left'}
      \`}
      dir={direction}
    >
      {children}
    </div>
  );
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ i18n Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Content Strategy</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Plan for text expansion (German can be 30% longer)</li>
                <li>• Use ICU message format for complex pluralization</li>
                <li>• Separate content from code early in development</li>
                <li>• Consider cultural differences, not just language</li>
                <li>• Use professional translation services for production</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Technical Implementation</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Implement fallback mechanisms for missing translations</li>
                <li>• Use TypeScript for translation key type safety</li>
                <li>• Optimize translation loading (lazy load, code splitting)</li>
                <li>• Test with pseudo-localization during development</li>
                <li>• Monitor translation coverage and usage analytics</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">SEO Considerations</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use hreflang tags for language variants</li>
                <li>• Implement proper canonical URLs</li>
                <li>• Localize meta descriptions and titles</li>
                <li>• Consider separate domains vs. subdirectories</li>
                <li>• Submit localized sitemaps to search engines</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance Tips</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Lazy load translation files</li>
                <li>• Cache translations in localStorage/sessionStorage</li>
                <li>• Use CDN for translation file delivery</li>
                <li>• Implement translation preloading for critical paths</li>
                <li>• Consider server-side translation for better SEO</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}