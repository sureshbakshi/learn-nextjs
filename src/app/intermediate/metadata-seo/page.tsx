import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export const metadata = {
  title: 'Metadata & SEO | Next.js Learning',
  description: 'Master dynamic metadata, Open Graph images, and SEO optimization in Next.js applications.',
};

export default function MetadataSEOPage() {
  const staticMetadataCode = `// app/about/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | My Company',
  description: 'Learn more about our company, mission, and values.',
  keywords: ['company', 'about', 'mission', 'values'],
  authors: [{ name: 'John Doe', url: 'https://johndoe.com' }],
  openGraph: {
    title: 'About Us | My Company',
    description: 'Learn more about our company, mission, and values.',
    url: 'https://mycompany.com/about',
    siteName: 'My Company',
    images: [
      {
        url: 'https://mycompany.com/og-about.jpg',
        width: 1200,
        height: 630,
        alt: 'About My Company',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | My Company',
    description: 'Learn more about our company, mission, and values.',
    images: ['https://mycompany.com/twitter-about.jpg'],
    creator: '@mycompany',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
      <p>Welcome to our company...</p>
    </div>
  );
}`;

  const dynamicMetadataCode = `// app/blog/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: { slug: string };
}

// Generate metadata dynamically
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    };
  }
  
  return {
    title: \`\${post.title} | My Blog\`,
    description: post.excerpt || post.content.substring(0, 160),
    keywords: post.tags,
    authors: [{ name: post.author.name, url: post.author.website }],
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: \`https://myblog.com/blog/\${post.slug}\`,
      siteName: 'My Blog',
      images: [
        {
          url: post.featuredImage || 'https://myblog.com/default-og.jpg',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'en_US',
      type: 'article',
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage || 'https://myblog.com/default-twitter.jpg'],
      creator: \`@\${post.author.twitter}\`,
    },
    alternates: {
      canonical: \`https://myblog.com/blog/\${post.slug}\`,
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    notFound();
  }
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>By {post.author.name} on {post.publishedAt}</p>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}`;

  const dynamicOGCode = `// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'Default Title';
  const description = searchParams.get('description') || 'Default description';
  const author = searchParams.get('author') || 'Anonymous';
  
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
          fontFamily: 'Inter, sans-serif',
          color: 'white',
          padding: '40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '800px',
            textAlign: 'center',
          }}
        >
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 'bold',
              marginBottom: '20px',
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: '24px',
              opacity: 0.9,
              marginBottom: '30px',
              lineHeight: 1.4,
            }}
          >
            {description}
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '18px',
              opacity: 0.8,
            }}
          >
            <span>By {author}</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

// Usage in metadata:
// openGraph: {
//   images: [{
//     url: \`/api/og?title=\${encodeURIComponent(post.title)}&description=\${encodeURIComponent(post.excerpt)}&author=\${encodeURIComponent(post.author.name)}\`,
//     width: 1200,
//     height: 630,
//     alt: post.title,
//   }],
// }`;

  const structuredDataCode = `// app/blog/[slug]/page.tsx
import { Metadata } from 'next';
import Script from 'next/script';

export default async function BlogPost({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  
  // Structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: post.author.website,
    },
    publisher: {
      '@type': 'Organization',
      name: 'My Blog',
      logo: {
        '@type': 'ImageObject',
        url: 'https://myblog.com/logo.png',
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': \`https://myblog.com/blog/\${post.slug}\`,
    },
  };
  
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://myblog.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://myblog.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: \`https://myblog.com/blog/\${post.slug}\`,
      },
    ],
  };
  
  return (
    <>
      {/* Structured Data */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([structuredData, breadcrumbData]),
        }}
      />
      
      <article>
        <h1>{post.title}</h1>
        <p>By {post.author.name} on {post.publishedAt}</p>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </>
  );
}`;

  const sitemapCode = `// app/sitemap.ts
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Get all posts from your data source
  const posts = await getAllPosts();
  
  // Static pages
  const staticPages = [
    {
      url: 'https://myblog.com',
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: 'https://myblog.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: 'https://myblog.com/blog',
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
  ];
  
  // Dynamic pages (blog posts)
  const dynamicPages = posts.map((post) => ({
    url: \`https://myblog.com/blog/\${post.slug}\`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));
  
  return [...staticPages, ...dynamicPages];
}`;

  const robotsCode = `// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/private/',
          '/*.json$',
          '/temp/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: 'https://myblog.com/sitemap.xml',
    host: 'https://myblog.com',
  };
}`;

  const manifestCode = `// app/manifest.ts
import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'My Blog - Web App',
    short_name: 'MyBlog',
    description: 'A modern blog built with Next.js',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    categories: ['blog', 'news', 'technology'],
    lang: 'en',
    orientation: 'portrait',
  };
}`;

  const seoHooksCode = `// hooks/useSEO.ts
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useSEO({
  title,
  description,
  canonical,
}: {
  title?: string;
  description?: string;
  canonical?: string;
}) {
  const router = useRouter();
  
  useEffect(() => {
    // Update page title
    if (title) {
      document.title = title;
    }
    
    // Update meta description
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
    
    // Update canonical URL
    if (canonical) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonical);
    }
  }, [title, description, canonical]);
}

// Usage in component:
// function MyComponent() {
//   useSEO({
//     title: 'Dynamic Page Title',
//     description: 'Dynamic page description',
//     canonical: 'https://myblog.com/current-page',
//   });
//   
//   return <div>Content</div>;
// }`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/intermediate" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Intermediate
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Metadata & SEO
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master dynamic metadata, Open Graph images, and SEO optimization in Next.js applications.
          </p>
        </div>

        {/* Key Concepts */}
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-green-800 dark:text-green-200 mb-4">
            Key Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                🏷️ Metadata Types
              </h3>
              <ul className="text-sm text-green-600 dark:text-green-400 space-y-1">
                <li>• Static metadata (export const metadata)</li>
                <li>• Dynamic metadata (generateMetadata)</li>
                <li>• Open Graph and Twitter Cards</li>
                <li>• Structured data (JSON-LD)</li>
                <li>• Robots and sitemap</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                🔍 SEO Features
              </h3>
              <ul className="text-sm text-green-600 dark:text-green-400 space-y-1">
                <li>• Dynamic Open Graph images</li>
                <li>• Automatic sitemap generation</li>
                <li>• Meta tags optimization</li>
                <li>• Canonical URLs</li>
                <li>• Web app manifest</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Static Metadata */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Static Metadata
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Define static metadata for pages that don't require dynamic data.
          </p>
          
          <CodeBlock 
            code={staticMetadataCode}
            title="Static Metadata Configuration"
            language="tsx"
          />
        </section>

        {/* Dynamic Metadata */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Dynamic Metadata
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Generate metadata based on page parameters and fetched data.
          </p>
          
          <CodeBlock 
            code={dynamicMetadataCode}
            title="Dynamic Metadata with generateMetadata"
            language="tsx"
          />
        </section>

        {/* Dynamic Open Graph Images */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Dynamic Open Graph Images
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Create dynamic Open Graph images using Next.js ImageResponse API.
          </p>
          
          <CodeBlock 
            code={dynamicOGCode}
            title="Dynamic OG Image Generation"
            language="tsx"
          />
        </section>

        {/* Structured Data */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Structured Data (JSON-LD)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Implement structured data for better search engine understanding.
          </p>
          
          <CodeBlock 
            code={structuredDataCode}
            title="Structured Data Implementation"
            language="tsx"
          />
        </section>

        {/* Sitemap */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Sitemap Generation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Automatically generate sitemaps for better search engine crawling.
          </p>
          
          <CodeBlock 
            code={sitemapCode}
            title="Dynamic Sitemap Generation"
            language="tsx"
          />
        </section>

        {/* Robots.txt */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Robots.txt Configuration
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Control search engine crawling behavior with robots.txt.
          </p>
          
          <CodeBlock 
            code={robotsCode}
            title="Robots.txt Configuration"
            language="tsx"
          />
        </section>

        {/* Web App Manifest */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Web App Manifest
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Configure your app as a Progressive Web App (PWA).
          </p>
          
          <CodeBlock 
            code={manifestCode}
            title="Web App Manifest"
            language="tsx"
          />
        </section>

        {/* SEO Hooks */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Client-Side SEO Updates
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Update SEO metadata dynamically on the client side when needed.
          </p>
          
          <CodeBlock 
            code={seoHooksCode}
            title="Custom SEO Hook"
            language="tsx"
          />
        </section>

        {/* SEO Checklist */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            📝 SEO Checklist
          </h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
                  Essential Meta Tags
                </h3>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-2">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Title tag (unique, descriptive, 50-60 chars)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Meta description (compelling, 150-160 chars)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Canonical URL (prevent duplicate content)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Open Graph tags (social media sharing)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Twitter Card tags (Twitter sharing)</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">
                  Technical SEO
                </h3>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-2">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>XML sitemap (automatic generation)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Robots.txt (crawling instructions)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Structured data (JSON-LD)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Mobile-friendly design</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✅</span>
                    <span>Fast loading times (Core Web Vitals)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 SEO Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Content</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Write unique, valuable content</li>
                <li>• Use semantic HTML structure</li>
                <li>• Optimize headings (H1, H2, H3)</li>
                <li>• Include relevant keywords naturally</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Optimize Core Web Vitals</li>
                <li>• Use Next.js Image optimization</li>
                <li>• Implement proper caching</li>
                <li>• Minimize JavaScript bundles</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Accessibility</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use proper alt text for images</li>
                <li>• Ensure keyboard navigation</li>
                <li>• Maintain good color contrast</li>
                <li>• Use ARIA labels appropriately</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}