import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function AdvancedRoutingPage() {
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
            Parallel & Intercepting Routes
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master advanced routing patterns for complex UI layouts and modal implementations in Next.js App Router.
          </p>
        </div>

        {/* Routing Concepts Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🗺️ Advanced Routing Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🔀 Parallel Routes</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Render multiple pages simultaneously in the same layout using named slots.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Use @folder syntax for slots</li>
                <li>• Independent loading states</li>
                <li>• Conditional rendering</li>
                <li>• Dashboard-style layouts</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🎯 Intercepting Routes</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Intercept navigation to show content in modals or overlays while preserving URLs.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Use (..) syntax for interception</li>
                <li>• Modal patterns</li>
                <li>• URL preservation</li>
                <li>• Social media-style overlays</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Parallel Routes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔀 Parallel Routes Implementation
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Dashboard Layout with Parallel Routes</h3>
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded text-sm font-mono">
            <div>app/</div>
            <div>  dashboard/</div>
            <div>    @analytics/</div>
            <div>      page.tsx</div>
            <div>      loading.tsx</div>
            <div>    @team/</div>
            <div>      page.tsx</div>
            <div>      loading.tsx</div>
            <div>    @notifications/</div>
            <div>      page.tsx</div>
            <div>    layout.tsx</div>
            <div>    page.tsx</div>
          </div>
          
          <CodeBlock 
            language="tsx"
            code={`// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  analytics,
  team,
  notifications
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Main content */}
        <div className="mb-8">
          {children}
        </div>
        
        {/* Parallel routes grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Analytics slot */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Analytics</h2>
              <React.Suspense fallback={<AnalyticsLoading />}>
                {analytics}
              </React.Suspense>
            </div>
          </div>
          
          {/* Side panels */}
          <div className="space-y-6">
            {/* Team slot */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Team</h2>
              <React.Suspense fallback={<TeamLoading />}>
                {team}
              </React.Suspense>
            </div>
            
            {/* Notifications slot */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Notifications</h2>
              <React.Suspense fallback={<NotificationsLoading />}>
                {notifications}
              </React.Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading components
function AnalyticsLoading() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
      <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
    </div>
  );
}

function TeamLoading() {
  return (
    <div className="animate-pulse space-y-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded flex-1"></div>
        </div>
      ))}
    </div>
  );
}

function NotificationsLoading() {
  return (
    <div className="animate-pulse space-y-2">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
      ))}
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Parallel Route Components</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/dashboard/@analytics/page.tsx
import { Suspense } from 'react';

async function getAnalyticsData() {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return {
    visitors: 12543,
    pageViews: 45231,
    bounceRate: 0.23,
    avgSession: '3m 45s'
  };
}

export default async function AnalyticsSlot() {
  const data = await getAnalyticsData();
  
  return (
    <div className="space-y-6">
      {/* Metrics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard title="Visitors" value={data.visitors.toLocaleString()} />
        <MetricCard title="Page Views" value={data.pageViews.toLocaleString()} />
        <MetricCard title="Bounce Rate" value={\`\${(data.bounceRate * 100).toFixed(1)}%\`} />
        <MetricCard title="Avg Session" value={data.avgSession} />
      </div>
      
      {/* Chart placeholder */}
      <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">📈</div>
          <p className="text-gray-600 dark:text-gray-400">Analytics Chart</p>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  );
}

// app/dashboard/@team/page.tsx
async function getTeamData() {
  await new Promise(resolve => setTimeout(resolve, 800));
  return [
    { id: 1, name: 'Alice Johnson', status: 'online', avatar: '👩‍💼' },
    { id: 2, name: 'Bob Smith', status: 'away', avatar: '👨‍💻' },
    { id: 3, name: 'Carol Davis', status: 'online', avatar: '👩‍🎨' },
    { id: 4, name: 'David Wilson', status: 'offline', avatar: '👨‍🔧' }
  ];
}

export default async function TeamSlot() {
  const team = await getTeamData();
  
  return (
    <div className="space-y-3">
      {team.map(member => (
        <div key={member.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          <div className="text-2xl">{member.avatar}</div>
          <div className="flex-1">
            <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
            <p className={\`text-xs \${
              member.status === 'online' ? 'text-green-600 dark:text-green-400' :
              member.status === 'away' ? 'text-yellow-600 dark:text-yellow-400' :
              'text-gray-500 dark:text-gray-500'
            }\`}>
              {member.status}
            </p>
          </div>
          <div className={\`w-2 h-2 rounded-full \${
            member.status === 'online' ? 'bg-green-500' :
            member.status === 'away' ? 'bg-yellow-500' :
            'bg-gray-400'
          }\`} />
        </div>
      ))}
    </div>
  );
}

// app/dashboard/@notifications/page.tsx
async function getNotifications() {
  await new Promise(resolve => setTimeout(resolve, 600));
  return [
    { id: 1, message: 'New user registered', time: '2 min ago', type: 'info' },
    { id: 2, message: 'Server response time increased', time: '5 min ago', type: 'warning' },
    { id: 3, message: 'Backup completed successfully', time: '10 min ago', type: 'success' },
    { id: 4, message: 'Payment failed for order #1234', time: '15 min ago', type: 'error' },
    { id: 5, message: 'New feature deployed', time: '1 hour ago', type: 'info' }
  ];
}

export default async function NotificationsSlot() {
  const notifications = await getNotifications();
  
  return (
    <div className="space-y-2">
      {notifications.map(notification => (
        <div key={notification.id} className="p-3 rounded-lg border-l-4 bg-gray-50 dark:bg-gray-700 border-l-blue-500">
          <p className="text-sm text-gray-900 dark:text-white">{notification.message}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.time}</p>
        </div>
      ))}
    </div>
  );
}`}
          />
        </div>

        {/* Intercepting Routes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Intercepting Routes for Modals
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Photo Gallery with Modal Interception</h3>
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded text-sm font-mono">
            <div>app/</div>
            <div>  gallery/</div>
            <div>    (..)photo/</div>
            <div>      [id]/</div>
            <div>        page.tsx   // Modal version</div>
            <div>    layout.tsx</div>
            <div>    page.tsx</div>
            <div>  photo/</div>
            <div>    [id]/</div>
            <div>      page.tsx    // Full page version</div>
          </div>
          
          <CodeBlock 
            language="tsx"
            code={`// app/gallery/layout.tsx
export default function GalleryLayout({
  children,
  modal
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div>
      {children}
      {modal}
    </div>
  );
}

// app/gallery/page.tsx
import Link from 'next/link';
import Image from 'next/image';

const photos = [
  { id: 1, src: '/photos/1.jpg', alt: 'Mountain landscape', title: 'Mountain View' },
  { id: 2, src: '/photos/2.jpg', alt: 'Ocean sunset', title: 'Ocean Sunset' },
  { id: 3, src: '/photos/3.jpg', alt: 'City skyline', title: 'City Lights' },
  { id: 4, src: '/photos/4.jpg', alt: 'Forest path', title: 'Forest Path' },
  { id: 5, src: '/photos/5.jpg', alt: 'Desert dunes', title: 'Desert Dunes' },
  { id: 6, src: '/photos/6.jpg', alt: 'Lake reflection', title: 'Lake Reflection' }
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Photo Gallery
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map(photo => (
          <Link key={photo.id} href={\`/photo/\${photo.id}\`}>
            <div className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">
                {photo.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// app/gallery/(..)photo/[id]/page.tsx - Modal version
import { Modal } from '@/components/ui/Modal';
import Image from 'next/image';
import { notFound } from 'next/navigation';

const photos = [
  { id: 1, src: '/photos/1.jpg', alt: 'Mountain landscape', title: 'Mountain View', description: 'A breathtaking view of snow-capped mountains at sunrise.' },
  { id: 2, src: '/photos/2.jpg', alt: 'Ocean sunset', title: 'Ocean Sunset', description: 'Golden hour over the Pacific Ocean with vibrant colors.' },
  // ... more photos
];

export default function PhotoModal({ params }: { params: { id: string } }) {
  const photo = photos.find(p => p.id === parseInt(params.id));
  
  if (!photo) {
    notFound();
  }
  
  return (
    <Modal>
      <div className="relative max-w-4xl max-h-[90vh] mx-auto">
        {/* Close button */}
        <button 
          className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70"
          onClick={() => window.history.back()}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        {/* Image */}
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-contain"
            priority
          />
        </div>
        
        {/* Photo info */}
        <div className="p-6 bg-white dark:bg-gray-800 rounded-b-lg">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {photo.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {photo.description}
          </p>
        </div>
      </div>
    </Modal>
  );
}

// app/photo/[id]/page.tsx - Full page version
export default function PhotoPage({ params }: { params: { id: string } }) {
  const photo = photos.find(p => p.id === parseInt(params.id));
  
  if (!photo) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Link 
          href="/gallery"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 mb-6"
        >
          ← Back to Gallery
        </Link>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-6">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-contain"
              priority
            />
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {photo.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              {photo.description}
            </p>
            
            {/* Additional photo details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Camera:</span>
                <p className="font-medium">Canon EOS R5</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Lens:</span>
                <p className="font-medium">24-70mm f/2.8</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Settings:</span>
                <p className="font-medium">f/8, 1/250s, ISO 100</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Location:</span>
                <p className="font-medium">Yosemite National Park</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Modal Component</h3>
          <CodeBlock 
            language="tsx"
            code={`// components/ui/Modal.tsx
'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Handle escape key
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        router.back();
      }
    }
    
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [router]);
  
  return createPortal(
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => router.back()}
      />
      
      {/* Modal content */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="relative max-w-full max-h-full overflow-auto">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}`}
          />
        </div>

        {/* Route Interception Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Route Interception Patterns
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interception Conventions</h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <ul className="space-y-2 text-sm">
                  <li><code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">(.)folder</code> - Intercept routes at the same level</li>
                  <li><code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">(..)folder</code> - Intercept routes one level up</li>
                  <li><code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">(..)(..)folder</code> - Intercept routes two levels up</li>
                  <li><code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">(...)folder</code> - Intercept routes from the app root</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Common Use Cases</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Social Media Modals</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Photo/video overlays</li>
                    <li>• Profile quick views</li>
                    <li>• Comment threads</li>
                    <li>• Share dialogs</li>
                  </ul>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">E-commerce Patterns</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Product quick view</li>
                    <li>• Shopping cart sidebar</li>
                    <li>• Checkout overlays</li>
                    <li>• Size/color selectors</li>
                  </ul>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Admin Dashboards</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Edit forms in modals</li>
                    <li>• Detail views</li>
                    <li>• Confirmation dialogs</li>
                    <li>• Settings panels</li>
                  </ul>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Content Platforms</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Article previews</li>
                    <li>• Media players</li>
                    <li>• Author profiles</li>
                    <li>• Related content</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Advanced Routing Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Parallel Routes</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use for independent data fetching</li>
                <li>• Implement proper loading states</li>
                <li>• Handle errors gracefully</li>
                <li>• Consider mobile responsiveness</li>
                <li>• Use default.tsx for fallbacks</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Intercepting Routes</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Always provide full page fallback</li>
                <li>• Handle browser back/forward</li>
                <li>• Implement keyboard navigation</li>
                <li>• Consider accessibility (ARIA)</li>
                <li>• Test direct URL access</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Lazy load modal content</li>
                <li>• Preload critical routes</li>
                <li>• Optimize bundle splitting</li>
                <li>• Use Suspense boundaries</li>
                <li>• Monitor Core Web Vitals</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">User Experience</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Preserve scroll position</li>
                <li>• Smooth transitions</li>
                <li>• Clear visual hierarchy</li>
                <li>• Consistent navigation patterns</li>
                <li>• Mobile-first design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}