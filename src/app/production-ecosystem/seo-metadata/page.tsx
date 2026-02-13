'use client';

import Link from 'next/link';
import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

export default function SEOMetadataPage() {
  const [activeTab, setActiveTab] = useState('generateMetadata');

  const generateMetadataExample = `// app/blog/[slug]/page.tsx
import { Metadata } from 'next';

interface Props {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

// Dynamic metadata generation
export async function generateMetadata(
  { params, searchParams }: Props
): Promise<Metadata> {
  // Fetch data
  const post = await getPost(params.slug);
  
  // Generate Open Graph image URL
  const ogImageUrl = \`https://your-domain.com/api/og?title=\${encodeURIComponent(post.title)}&author=\${encodeURIComponent(post.author)}\`;
  
  return {
    title: \`\${post.title} | Your Blog\`,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: \`https://your-domain.com/blog/\${params.slug}\`,
      siteName: 'Your Blog',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
      creator: '@yourtwitterhandle',
    },
    robots: {
      index: post.published,
      follow: true,
      googleBot: {
        index: post.published,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: \`https://your-domain.com/blog/\${params.slug}\`,
      languages: {
        'en-US': \`/en/blog/\${params.slug}\`,
        'es-ES': \`/es/blog/\${params.slug}\`,
      },
    },
  };
}

async function getPost(slug: string) {
  // Fetch from your data source
  const response = await fetch(\`https://api.example.com/posts/\${slug}\`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  return response.json();
}

export default function BlogPost({ params }: Props) {
  return (
    <article>
      {/* Your blog post content */}
    </article>
  );
}`;

  const dynamicOGImageExample = `// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Extract parameters
    const title = searchParams.get('title')?.slice(0, 100) || 'Default Title';
    const author = searchParams.get('author') || 'Anonymous';
    const category = searchParams.get('category') || 'Blog';
    
    // Load custom font (optional)
    const fontData = await fetch(
      new URL('./Inter-Bold.woff', import.meta.url)
    ).then((res) => res.arrayBuffer());
    
    return new ImageResponse(
      (
        <div
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter',
            color: 'white',
            padding: '40px',
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '20px',
              lineHeight: 1.2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 24,
              opacity: 0.8,
              marginBottom: '40px',
            }}
          >
            by {author}
          </div>
          <div
            style={{
              fontSize: 18,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              padding: '8px 16px',
              borderRadius: '20px',
            }}
          >
            {category}
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          {
            name: 'Inter',
            data: fontData,
            style: 'normal',
            weight: 700,
          },
        ],
      }
    );
  } catch (e: any) {
    console.log(\`Failed to generate the image: \${e.message}\`);
    return new Response(\`Failed to generate the image\`, {
      status: 500,
    });
  }
}`;

  const sitemapExample = `// app/sitemap.ts
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch your dynamic routes
  const posts = await fetch('https://api.example.com/posts').then((res) =>
    res.json()
  );
  
  const products = await fetch('https://api.example.com/products').then((res) =>
    res.json()
  );
  
  // Static routes
  const staticRoutes = [
    {
      url: 'https://your-domain.com',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
    {
      url: 'https://your-domain.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: 'https://your-domain.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
  ];
  
  // Dynamic blog post routes
  const postRoutes = posts.map((post: any) => ({
    url: \`https://your-domain.com/blog/\${post.slug}\`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  
  // Dynamic product routes
  const productRoutes = products.map((product: any) => ({
    url: \`https://your-domain.com/products/\${product.slug}\`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  
  return [...staticRoutes, ...postRoutes, ...productRoutes];
}`;

  const robotsExample = `// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://your-domain.com';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/private/',
          '/_next/',
          '/temp/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/private/',
        ],
        crawlDelay: 2,
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: '/admin/',
        crawlDelay: 1,
      },
    ],
    sitemap: \`\${baseUrl}/sitemap.xml\`,
    host: baseUrl,
  };
}`;

  const structuredDataExample = `// components/StructuredData.tsx
import Script from 'next/script';

interface BlogPostStructuredDataProps {
  post: {
    title: string;
    content: string;
    author: string;
    publishedAt: string;
    updatedAt: string;
    url: string;
    imageUrl: string;
    category: string;
  };
}

export function BlogPostStructuredData({ post }: BlogPostStructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.content.substring(0, 160),
    image: post.imageUrl,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Your Company',
      logo: {
        '@type': 'ImageObject',
        url: 'https://your-domain.com/logo.png',
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': post.url,
    },
    articleSection: post.category,
    wordCount: post.content.split(' ').length,
  };

  return (
    <Script
      id="blog-post-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// Product structured data example
interface ProductStructuredDataProps {
  product: {
    name: string;
    description: string;
    price: number;
    currency: string;
    availability: string;
    brand: string;
    sku: string;
    imageUrl: string;
    rating?: number;
    reviewCount?: number;
  };
}

export function ProductStructuredData({ product }: ProductStructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.imageUrl,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    sku: product.sku,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: product.currency,
      availability: \`https://schema.org/\${product.availability}\`,
      seller: {
        '@type': 'Organization',
        name: 'Your Store',
      },
    },
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount || 1,
      },
    }),
  };

  return (
    <Script
      id="product-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}`;

  const seoHooksExample = `// hooks/useSEO.ts
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
}

export function useSEO(seoData: SEOData) {
  const router = useRouter();
  
  useEffect(() => {
    // Update document title
    document.title = seoData.title;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', seoData.description);
    
    // Update canonical URL
    if (seoData.canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', seoData.canonical);
    }
    
    // Handle noindex
    if (seoData.noindex) {
      let robotsMeta = document.querySelector('meta[name="robots"]');
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }
  }, [seoData]);
}

// SEO utilities
export const seoUtils = {
  // Generate meta title with proper length
  generateTitle: (title: string, siteName: string, maxLength = 60) => {
    const fullTitle = \`\${title} | \${siteName}\`;
    return fullTitle.length > maxLength 
      ? \`\${title.substring(0, maxLength - siteName.length - 3)}... | \${siteName}\`
      : fullTitle;
  },
  
  // Generate meta description with proper length
  generateDescription: (description: string, maxLength = 160) => {
    return description.length > maxLength 
      ? \`\${description.substring(0, maxLength - 3)}...\`
      : description;
  },
  
  // Extract keywords from content
  extractKeywords: (content: string, maxKeywords = 10) => {
    const words = content
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3);
    
    const frequency: { [key: string]: number } = {};
    words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });
    
    return Object.entries(frequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, maxKeywords)
      .map(([word]) => word);
  },
  
  // Generate slug from title
  generateSlug: (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },
};`;

  const tabs = [
    { id: 'generateMetadata', label: 'Generate Metadata', content: generateMetadataExample },
    { id: 'dynamicOG', label: 'Dynamic OG Images', content: dynamicOGImageExample },
    { id: 'sitemap', label: 'Sitemap Generation', content: sitemapExample },
    { id: 'robots', label: 'Robots.txt', content: robotsExample },
    { id: 'structuredData', label: 'Structured Data', content: structuredDataExample },
    { id: 'seoHooks', label: 'SEO Hooks & Utils', content: seoHooksExample },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <Link 
          href="/production-ecosystem" 
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Production Ecosystem
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          SEO & Metadata
        </h1>
        <p className="text-xl text-gray-600">
          Master dynamic metadata generation, Open Graph images, and SEO optimization in Next.js
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <LearningCard
          title="Dynamic Metadata"
          description="Generate SEO-optimized metadata dynamically using generateMetadata"
          concepts={['generateMetadata', 'Open Graph', 'Twitter Cards', 'Meta Tags']}
        />
        <LearningCard
          title="Dynamic OG Images"
          description="Create dynamic Open Graph images using Next.js ImageResponse API"
          concepts={['ImageResponse', 'Edge Runtime', 'Custom Fonts', 'Dynamic Content']}
        />
        <LearningCard
          title="Sitemap & Robots"
          description="Automatically generate sitemaps and robots.txt for better SEO"
          concepts={['Dynamic Sitemap', 'Robots.txt', 'Search Engines', 'Crawling']}
        />
        <LearningCard
          title="Structured Data"
          description="Implement JSON-LD structured data for rich search results"
          concepts={['Schema.org', 'JSON-LD', 'Rich Snippets', 'Search Results']}
        />
        <LearningCard
          title="SEO Utilities"
          description="Custom hooks and utilities for SEO optimization"
          concepts={['Custom Hooks', 'Meta Management', 'SEO Utils', 'Client-side SEO']}
        />
        <LearningCard
          title="Performance SEO"
          description="Optimize SEO performance with caching and best practices"
          concepts={['Core Web Vitals', 'Page Speed', 'SEO Performance', 'Optimization']}
        />
      </div>

      {/* Interactive Tabs */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          <CodeBlock 
            code={tabs.find(tab => tab.id === activeTab)?.content || ''}
            language="typescript"
          />
        </div>
      </div>

      {/* Key Concepts */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Key SEO Concepts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Metadata Best Practices</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use generateMetadata for dynamic content</li>
              <li>• Keep titles under 60 characters</li>
              <li>• Keep descriptions under 160 characters</li>
              <li>• Include relevant keywords naturally</li>
              <li>• Use unique titles and descriptions per page</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Open Graph Optimization</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use 1200x630 pixel images for best results</li>
              <li>• Generate dynamic OG images with ImageResponse</li>
              <li>• Include title, description, and branding</li>
              <li>• Test with social media debuggers</li>
              <li>• Optimize image file sizes</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Structured Data Benefits</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Rich snippets in search results</li>
              <li>• Better search engine understanding</li>
              <li>• Enhanced click-through rates</li>
              <li>• Support for various content types</li>
              <li>• Google Search Console insights</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Performance SEO</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Core Web Vitals optimization</li>
              <li>• Image optimization with next/image</li>
              <li>• Proper caching strategies</li>
              <li>• Minimize layout shifts</li>
              <li>• Fast loading times</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Common Pitfalls */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Common SEO Pitfalls</h3>
        <div className="space-y-3 text-red-700">
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Duplicate metadata:</strong> Using the same title/description across multiple pages</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Missing alt text:</strong> Not providing alt attributes for images</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Slow OG generation:</strong> Not caching dynamic Open Graph images</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Invalid structured data:</strong> Not validating JSON-LD with Google's testing tool</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Blocking important pages:</strong> Accidentally disallowing important pages in robots.txt</span>
          </div>
        </div>
      </div>
    </div>
  );
}