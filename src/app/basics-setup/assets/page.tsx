import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function AssetsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/basics-setup" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Basics & Setup
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            🖼️ Asset Optimization
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master the Image component for automatic resizing, lazy loading, and performance optimization.
          </p>
        </div>

        {/* Next.js Image Component */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🖼️ Next.js Image Component
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic Image Usage</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Static Images</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';
import heroImage from '/public/hero.jpg';

export default function Hero() {
  return (
    <div className="relative h-96">
      <Image
        src={heroImage}
        alt="Hero image"
        fill
        className="object-cover"
        priority // Load immediately for above-fold content
      />
      
      {/* Or with explicit dimensions */}
      <Image
        src="/logo.png"
        alt="Company logo"
        width={200}
        height={100}
        className="mx-auto"
      />
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Dynamic Images</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';

interface ProductProps {
  product: {
    id: string;
    name: string;
    imageUrl: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative h-48">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
      </div>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Advanced Image Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Responsive Images</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';

export default function ResponsiveImage() {
  return (
    <div className="w-full">
      <Image
        src="/hero-image.jpg"
        alt="Responsive hero"
        width={1200}
        height={600}
        className="w-full h-auto"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        priority
      />
      
      {/* Art direction with different images */}
      <picture>
        <source
          media="(max-width: 640px)"
          srcSet="/mobile-hero.jpg"
        />
        <source
          media="(max-width: 1024px)"
          srcSet="/tablet-hero.jpg"
        />
        <Image
          src="/desktop-hero.jpg"
          alt="Hero image"
          width={1200}
          height={400}
          className="w-full h-auto"
        />
      </picture>
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Image with Placeholder</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';

export default function ImageWithPlaceholder() {
  return (
    <div className="space-y-4">
      {/* Blur placeholder */}
      <Image
        src="/profile.jpg"
        alt="Profile picture"
        width={300}
        height={300}
        className="rounded-full"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
      />
      
      {/* Empty placeholder */}
      <Image
        src="/gallery-image.jpg"
        alt="Gallery image"
        width={400}
        height={300}
        className="rounded-lg"
        placeholder="empty"
        loading="lazy"
      />
      
      {/* Custom loading component */}
      <div className="relative">
        <Image
          src="/large-image.jpg"
          alt="Large image"
          width={800}
          height={600}
          className="rounded-lg"
          onLoad={() => console.log('Image loaded')}
          onError={() => console.log('Image failed to load')}
        />
      </div>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Image Configuration
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">next.config.js Setup</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Configure external image domains
    domains: [
      'example.com',
      'images.unsplash.com',
      'cdn.shopify.com',
    ],
    
    // Or use remotePatterns for more control
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: '**.amazonaws.com',
      },
    ],
    
    // Image formats
    formats: ['image/webp', 'image/avif'],
    
    // Image sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // Quality settings
    quality: 75, // Default quality
    
    // Minimize automatic static optimization
    minimumCacheTTL: 60,
    
    // Disable static imports in favor of dynamic
    disableStaticImages: false,
    
    // Custom loader
    loader: 'default', // 'default' | 'imgix' | 'cloudinary' | 'akamai' | 'custom'
    
    // Placeholder data URL for blur placeholder
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Custom Image Loader</h3>
              <CodeBlock 
                language="tsx"
                code={`// lib/imageLoader.ts
export default function customLoader({ src, width, quality }: {
  src: string;
  width: number;
  quality?: number;
}) {
  // Example: Cloudinary loader
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 75}\`];
  return \`https://res.cloudinary.com/your-cloud/image/fetch/\${params.join(',')}\${src}\`;
}

// Usage in component
import Image from 'next/image';
import customLoader from '@/lib/imageLoader';

export default function CustomImage() {
  return (
    <Image
      loader={customLoader}
      src="/example.jpg"
      alt="Custom loaded image"
      width={500}
      height={300}
    />
  );
}

// Or configure globally in next.config.js
// module.exports = {
//   images: {
//     loader: 'custom',
//     loaderFile: './lib/imageLoader.ts',
//   },
// }`}
              />
            </div>
          </div>
        </div>

        {/* Static Assets */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📁 Static Assets Management
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Public Directory Structure</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Recommended Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`public/
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── manifest.json
├── images/
│   ├── logo.svg
│   ├── hero/
│   │   ├── hero-desktop.jpg
│   │   ├── hero-tablet.jpg
│   │   └── hero-mobile.jpg
│   ├── products/
│   └── avatars/
├── icons/
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   └── icon-512.png
├── fonts/
│   ├── inter-var.woff2
│   └── roboto-mono.woff2
└── documents/
    ├── terms.pdf
    └── privacy.pdf`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Asset Usage</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// components/Layout.tsx
import Image from 'next/image';
import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div>
      <header>
        <Link href="/">
          <Image
            src="/images/logo.svg"
            alt="Company Logo"
            width={120}
            height={40}
            priority
          />
        </Link>
      </header>
      
      <main>{children}</main>
      
      <footer>
        <div className="flex space-x-4">
          <a href="/documents/terms.pdf" target="_blank">
            Terms of Service
          </a>
          <a href="/documents/privacy.pdf" target="_blank">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
}

// Direct access to public files
// <img src="/favicon.ico" /> → public/favicon.ico
// <link href="/manifest.json" /> → public/manifest.json`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Font Optimization</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Google Fonts</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/layout.tsx
import { Inter, Roboto_Mono } from 'next/font/google';

// Configure fonts
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\`\${inter.variable} \${robotoMono.variable}\`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}

// In Tailwind config
// module.exports = {
//   theme: {
//     extend: {
//       fontFamily: {
//         sans: ['var(--font-inter)'],
//         mono: ['var(--font-roboto-mono)'],
//       },
//     },
//   },
// }`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Local Fonts</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/layout.tsx
import localFont from 'next/font/local';

// Load local font
const customFont = localFont({
  src: [
    {
      path: '../public/fonts/custom-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/custom-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-custom',
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={customFont.variable}>
      <body className={customFont.className}>
        {children}
      </body>
    </html>
  );
}

// Preload critical fonts
export function generateMetadata() {
  return {
    other: {
      'preload': '/fonts/custom-regular.woff2 as font',
    },
  };
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Optimization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Performance Optimization
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Image Optimization Techniques</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Lazy Loading Strategy</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

export default function LazyImageGallery({ images }) {
  const [visibleImages, setVisibleImages] = useState(new Set());
  const observerRef = useRef();
  
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageId = entry.target.getAttribute('data-image-id');
            setVisibleImages(prev => new Set([...prev, imageId]));
            observerRef.current.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '100px' }
    );
    
    return () => observerRef.current?.disconnect();
  }, []);
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div
          key={image.id}
          data-image-id={image.id}
          ref={(el) => {
            if (el && observerRef.current) {
              observerRef.current.observe(el);
            }
          }}
          className="aspect-square relative"
        >
          {visibleImages.has(image.id) ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 rounded-lg animate-pulse" />
          )}
        </div>
      ))}
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Progressive Image Loading</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Image from 'next/image';
import { useState } from 'react';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  lowQualitySrc?: string;
}

export default function ProgressiveImage({
  src,
  alt,
  width,
  height,
  lowQualitySrc,
}: ProgressiveImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [lowQualityLoaded, setLowQualityLoaded] = useState(false);
  
  return (
    <div className="relative overflow-hidden">
      {/* Low quality placeholder */}
      {lowQualitySrc && (
        <Image
          src={lowQualitySrc}
          alt={alt}
          width={width}
          height={height}
          className={\`absolute inset-0 transition-opacity duration-300 \${
            imageLoaded ? 'opacity-0' : 'opacity-100'
          } filter blur-sm\`}
          onLoad={() => setLowQualityLoaded(true)}
          priority
        />
      )}
      
      {/* High quality image */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={\`transition-opacity duration-300 \${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }\`}
        onLoad={() => setImageLoaded(true)}
        loading="lazy"
      />
      
      {/* Loading indicator */}
      {!imageLoaded && !lowQualityLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
        </div>
      )}
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Asset Preloading</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/layout.tsx - Preload critical assets
import { Metadata } from 'next';

export const metadata: Metadata = {
  other: {
    // Preload critical images
    'preload-image-1': '<link rel="preload" as="image" href="/hero-image.jpg">',
    'preload-image-2': '<link rel="preload" as="image" href="/logo.svg">',
    
    // Preload fonts
    'preload-font-1': '<link rel="preload" as="font" href="/fonts/inter-var.woff2" type="font/woff2" crossorigin>',
  },
};

// components/ImagePreloader.tsx
import { useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
}

export default function ImagePreloader({ images }: ImagePreloaderProps) {
  useEffect(() => {
    images.forEach((src) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }, [images]);
  
  return null;
}

// Usage in page
export default function HomePage() {
  const criticalImages = [
    '/hero-banner.jpg',
    '/featured-product.jpg',
  ];
  
  return (
    <>
      <ImagePreloader images={criticalImages} />
      {/* Rest of your page */}
    </>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Asset Optimization Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use Next.js Image component for automatic optimization</li>
                <li>• Implement proper sizing with responsive images</li>
                <li>• Use priority loading for above-the-fold images</li>
                <li>• Optimize image formats (WebP, AVIF)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">User Experience</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Provide meaningful alt text for accessibility</li>
                <li>• Use blur placeholders for smooth loading</li>
                <li>• Implement progressive image enhancement</li>
                <li>• Handle loading and error states gracefully</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">SEO & Accessibility</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use descriptive file names and alt attributes</li>
                <li>• Implement proper image sitemaps</li>
                <li>• Ensure images work without JavaScript</li>
                <li>• Provide text alternatives for complex images</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Maintenance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Organize assets with clear folder structure</li>
                <li>• Use consistent naming conventions</li>
                <li>• Implement automated image optimization pipelines</li>
                <li>• Monitor Core Web Vitals for image performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}