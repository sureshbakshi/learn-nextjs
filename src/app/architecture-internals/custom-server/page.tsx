import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function CustomServerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/architecture-internals" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Architecture Internals
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Custom Server Setup
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Learn when and how to use Custom Server with Express for specialized requirements.
          </p>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Important Considerations
              </h3>
              <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                <p>Custom servers disable many Next.js optimizations including:</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Automatic Static Optimization</li>
                  <li>Serverless Functions</li>
                  <li>Edge Runtime support</li>
                  <li>Some performance optimizations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* When to Use Custom Server */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🤔 When to Use Custom Server
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-green-600 dark:text-green-400">
                ✅ Good Use Cases
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <strong>WebSocket servers:</strong> Real-time features like chat</li>
                <li>• <strong>Custom routing logic:</strong> Complex URL patterns</li>
                <li>• <strong>Legacy API integration:</strong> Existing Express middleware</li>
                <li>• <strong>Custom authentication:</strong> Complex auth flows</li>
                <li>• <strong>Proxy servers:</strong> API gateway functionality</li>
                <li>• <strong>File uploads:</strong> Custom upload handling</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">
                ❌ Avoid Custom Server For
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <strong>Simple APIs:</strong> Use API routes instead</li>
                <li>• <strong>Static sites:</strong> Defeats the purpose of SSG</li>
                <li>• <strong>Serverless deployment:</strong> Won't work on Vercel</li>
                <li>• <strong>Edge functions:</strong> Custom servers run on Node.js</li>
                <li>• <strong>Simple middleware:</strong> Use middleware.ts instead</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Basic Express Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Basic Express Custom Server
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Install Dependencies</h3>
          <CodeBlock 
            language="bash"
            code={`npm install express
npm install -D @types/express`}
          />
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">2. Create Custom Server</h3>
          <CodeBlock 
            language="javascript"
            code={`// server.js
const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

// Prepare the Next.js app
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  
  // Custom middleware
  server.use(express.json({ limit: '50mb' }));
  server.use(express.urlencoded({ extended: true }));
  
  // Custom API routes
  server.post('/api/custom-upload', (req, res) => {
    // Custom file upload logic
    console.log('Custom upload handler');
    res.json({ success: true });
  });
  
  // WebSocket setup (example with socket.io)
  const { createServer } = require('http');
  const { Server } = require('socket.io');
  
  const httpServer = createServer(server);
  const io = new Server(httpServer);
  
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    socket.on('message', (data) => {
      io.emit('message', data);
    });
    
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
  
  // Custom routing patterns
  server.get('/blog/:year(\\d{4})/:month(\\d{2})/:slug', (req, res) => {
    const actualPage = '/blog/post';
    const queryParams = {
      year: req.params.year,
      month: req.params.month,
      slug: req.params.slug
    };
    app.render(req, res, actualPage, queryParams);
  });
  
  // Proxy API requests
  server.use('/api/proxy/*', (req, res) => {
    const proxyUrl = \`https://external-api.com\${req.path.replace('/api/proxy', '')}\`;
    // Implement proxy logic here
    res.json({ proxied: true, url: proxyUrl });
  });
  
  // Handle all other routes with Next.js
  server.all('*', (req, res) => {
    return handle(req, res);
  });
  
  httpServer.listen(port, (err) => {
    if (err) throw err;
    console.log(\`> Ready on http://\${hostname}:\${port}\`);
  });
});`}
          />
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">3. Update package.json</h3>
          <CodeBlock 
            language="json"
            code={`{
  "scripts": {
    "dev": "node server.js",
    "build": "next build",
    "start": "NODE_ENV=production node server.js"
  }
}`}
          />
        </div>

        {/* Advanced Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔧 Advanced Custom Server Patterns
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">TypeScript Custom Server</h3>
          <CodeBlock 
            language="typescript"
            code={`// server.ts
import express from 'express';
import next from 'next';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { parse } from 'url';

interface CustomRequest extends express.Request {
  user?: {
    id: string;
    email: string;
  };
}

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();
  const httpServer = createServer(server);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: dev ? 'http://localhost:3000' : 'https://yourdomain.com',
      methods: ['GET', 'POST']
    }
  });
  
  // Middleware
  server.use(express.json());
  server.use(express.urlencoded({ extended: true }));
  
  // Custom authentication middleware
  const authenticateUser = async (req: CustomRequest, res: express.Response, next: express.NextFunction) => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (token) {
      try {
        // Verify JWT token
        const user = await verifyToken(token);
        req.user = user;
      } catch (error) {
        console.error('Auth error:', error);
      }
    }
    
    next();
  };
  
  // Apply auth middleware to protected routes
  server.use('/api/protected/*', authenticateUser);
  
  // Custom API endpoints
  server.post('/api/protected/upload', (req: CustomRequest, res) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    // Handle file upload
    res.json({ success: true, userId: req.user.id });
  });
  
  // WebSocket authentication
  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    try {
      const user = await verifyToken(token);
      socket.data.user = user;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });
  
  // WebSocket handlers
  io.on('connection', (socket) => {
    const user = socket.data.user;
    console.log(\`User \${user.email} connected\`);
    
    socket.join(\`user_\${user.id}\`);
    
    socket.on('join_room', (roomId: string) => {
      socket.join(roomId);
      socket.to(roomId).emit('user_joined', { user: user.email });
    });
  });
  
  // Handle Next.js pages
  server.all('*', (req, res) => {
    const parsedUrl = parse(req.url!, true);
    return handle(req, res, parsedUrl);
  });
  
  httpServer.listen(port, () => {
    console.log(\`> Ready on http://\${hostname}:\${port}\`);
  });
});

// Helper function
async function verifyToken(token: string) {
  // Implement JWT verification
  return { id: '1', email: 'user@example.com' };
}`}
          />
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Environment-Specific Configuration</h3>
          <CodeBlock 
            language="javascript"
            code={`// config/server.config.js
module.exports = {
  development: {
    hostname: 'localhost',
    port: 3000,
    cors: {
      origin: ['http://localhost:3000', 'http://localhost:3001'],
      credentials: true
    },
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 1000 // limit each IP to 1000 requests per windowMs
    }
  },
  production: {
    hostname: '0.0.0.0',
    port: process.env.PORT || 8080,
    cors: {
      origin: process.env.ALLOWED_ORIGINS?.split(',') || [],
      credentials: true
    },
    rateLimit: {
      windowMs: 15 * 60 * 1000,
      max: 100
    }
  }
};

// Usage in server.js
const config = require('./config/server.config')[process.env.NODE_ENV || 'development'];
const rateLimit = require('express-rate-limit');

server.use(rateLimit(config.rateLimit));
server.use(cors(config.cors));`}
          />
        </div>

        {/* Performance Considerations */}
        <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Performance & Deployment Considerations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Performance Tips</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Clustering:</strong> Use PM2 or Node.js cluster module</li>
                <li>• <strong>Caching:</strong> Implement Redis for session/data caching</li>
                <li>• <strong>Load balancing:</strong> Use nginx or cloud load balancers</li>
                <li>• <strong>Monitoring:</strong> Add health checks and metrics</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Deployment Options</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Docker:</strong> Containerize for consistent deployment</li>
                <li>• <strong>VPS/EC2:</strong> Traditional server deployment</li>
                <li>• <strong>Railway/Render:</strong> Platform-as-a-Service options</li>
                <li>• <strong>Kubernetes:</strong> For large-scale applications</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Docker Example</h3>
            <CodeBlock 
              language="dockerfile"
              code={`# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/server.js ./server.js

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]`}
            />
          </div>
        </div>

        {/* Migration Guide */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Migration from Standard Next.js
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Before Migration Checklist</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Evaluate if custom server is really needed</li>
                <li>• Consider middleware.ts for simple request modifications</li>
                <li>• Check if API routes can handle your use case</li>
                <li>• Plan for deployment platform changes</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Migration Steps</h3>
              <ol className="text-sm text-gray-600 dark:text-gray-400 space-y-1 list-decimal list-inside">
                <li>Create custom server file (server.js/ts)</li>
                <li>Update package.json scripts</li>
                <li>Move API logic to custom routes if needed</li>
                <li>Test all existing functionality</li>
                <li>Update deployment configuration</li>
                <li>Monitor performance after migration</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}