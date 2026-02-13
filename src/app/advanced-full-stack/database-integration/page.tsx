import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function DatabaseIntegrationPage() {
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
            Database Integration
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Connect to databases using Prisma, Drizzle ORM, or direct database connections with Next.js.
          </p>
        </div>

        {/* Database Options Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🗄️ Database Integration Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🔷 Prisma ORM</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Type-safe database client with excellent TypeScript support.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Auto-generated types</li>
                <li>• Migration system</li>
                <li>• Database introspection</li>
                <li>• Query builder</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🐉 Drizzle ORM</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Lightweight, performant ORM with SQL-like syntax.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• SQL-first approach</li>
                <li>• Zero runtime overhead</li>
                <li>• Edge-compatible</li>
                <li>• Flexible schema</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">📊 Direct SQL</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Raw SQL queries with database drivers for maximum control.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Full SQL control</li>
                <li>• Optimized queries</li>
                <li>• Custom functions</li>
                <li>• Database-specific features</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Prisma Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔷 Prisma ORM Setup & Usage
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Installation & Configuration</h3>
          <CodeBlock 
            language="bash"
            code={`# Install Prisma
npm install prisma @prisma/client
npm install -D prisma

# Initialize Prisma
npx prisma init

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed database
npx prisma db seed`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Schema Definition</h3>
          <CodeBlock 
            language="prisma"
            code={`// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  avatar    String?
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  posts     Post[]
  comments  Comment[]
  likes     Like[]
  
  @@map("users")
}

model Post {
  id          String   @id @default(cuid())
  title       String
  content     String?
  excerpt     String?
  slug        String   @unique
  published   Boolean  @default(false)
  featuredImg String?
  tags        String[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relations
  author      User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId    String
  comments    Comment[]
  likes       Like[]
  categories  PostCategory[]
  
  // Indexes
  @@index([published])
  @@index([authorId])
  @@index([createdAt])
  @@map("posts")
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  String
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId    String
  parent    Comment? @relation("CommentReplies", fields: [parentId], references: [id])
  parentId  String?
  replies   Comment[] @relation("CommentReplies")
  
  @@index([postId])
  @@index([authorId])
  @@map("comments")
}

model Category {
  id          String @id @default(cuid())
  name        String @unique
  slug        String @unique
  description String?
  color       String?
  
  // Relations
  posts       PostCategory[]
  
  @@map("categories")
}

model PostCategory {
  post       Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId     String
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  categoryId String
  
  @@id([postId, categoryId])
  @@map("post_categories")
}

model Like {
  id     String @id @default(cuid())
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId String
  post   Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId String
  
  @@unique([userId, postId])
  @@map("likes")
}

enum Role {
  USER
  ADMIN
  MODERATOR
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Database Client Setup</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query', 'error', 'warn'],
    errorFormat: 'pretty',
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Connection helper
export async function connectDB() {
  try {
    await prisma.$connect();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}

// Graceful shutdown
export async function disconnectDB() {
  await prisma.$disconnect();
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">CRUD Operations with Prisma</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/services/postService.ts
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export class PostService {
  // Create post
  static async createPost(data: {
    title: string;
    content: string;
    excerpt?: string;
    authorId: string;
    tags?: string[];
    categoryIds?: string[];
  }) {
    const slug = data.title.toLowerCase().replace(/\s+/g, '-');
    
    return await prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        excerpt: data.excerpt,
        slug,
        tags: data.tags || [],
        author: {
          connect: { id: data.authorId }
        },
        categories: data.categoryIds ? {
          create: data.categoryIds.map(categoryId => ({
            category: { connect: { id: categoryId } }
          }))
        } : undefined
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } },
        _count: { select: { comments: true, likes: true } }
      }
    });
  }
  
  // Get posts with pagination and filtering
  static async getPosts({
    page = 1,
    limit = 10,
    published = true,
    authorId,
    categoryId,
    search,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  }: {
    page?: number;
    limit?: number;
    published?: boolean;
    authorId?: string;
    categoryId?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  } = {}) {
    const skip = (page - 1) * limit;
    
    const where: Prisma.PostWhereInput = {
      published,
      ...(authorId && { authorId }),
      ...(categoryId && {
        categories: {
          some: { categoryId }
        }
      }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { content: { contains: search, mode: 'insensitive' } },
          { excerpt: { contains: search, mode: 'insensitive' } }
        ]
      })
    };
    
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          author: { select: { id: true, name: true, email: true, avatar: true } },
          categories: { include: { category: true } },
          _count: { select: { comments: true, likes: true } }
        }
      }),
      prisma.post.count({ where })
    ]);
    
    return {
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    };
  }
  
  // Get single post with comments
  static async getPost(slug: string) {
    return await prisma.post.findUnique({
      where: { slug },
      include: {
        author: { select: { id: true, name: true, email: true, avatar: true } },
        categories: { include: { category: true } },
        comments: {
          where: { parentId: null },
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            replies: {
              include: {
                author: { select: { id: true, name: true, avatar: true } }
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        },
        _count: { select: { comments: true, likes: true } }
      }
    });
  }
  
  // Update post
  static async updatePost(id: string, data: Partial<{
    title: string;
    content: string;
    excerpt: string;
    published: boolean;
    tags: string[];
  }>) {
    return await prisma.post.update({
      where: { id },
      data,
      include: {
        author: { select: { id: true, name: true, email: true } },
        categories: { include: { category: true } }
      }
    });
  }
  
  // Delete post
  static async deletePost(id: string) {
    return await prisma.post.delete({
      where: { id }
    });
  }
  
  // Advanced queries
  static async getPopularPosts(limit = 5) {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: {
        likes: { _count: 'desc' }
      },
      take: limit,
      include: {
        author: { select: { name: true, avatar: true } },
        _count: { select: { likes: true, comments: true } }
      }
    });
  }
  
  static async getRelatedPosts(postId: string, limit = 3) {
    // Get current post's categories
    const currentPost = await prisma.post.findUnique({
      where: { id: postId },
      include: { categories: true }
    });
    
    if (!currentPost) return [];
    
    const categoryIds = currentPost.categories.map(pc => pc.categoryId);
    
    return await prisma.post.findMany({
      where: {
        id: { not: postId },
        published: true,
        categories: {
          some: {
            categoryId: { in: categoryIds }
          }
        }
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: { name: true, avatar: true } },
        _count: { select: { likes: true, comments: true } }
      }
    });
  }
}`}
          />
        </div>

        {/* Server Actions with Prisma */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Server Actions with Database
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Post Management Actions</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/actions/posts.ts
'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

// Validation schemas
const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().optional(),
  published: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  categoryIds: z.array(z.string()).default([])
});

const updatePostSchema = createPostSchema.partial();

export async function createPost(formData: FormData) {
  try {
    const rawData = {
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      excerpt: formData.get('excerpt') as string || undefined,
      published: formData.get('published') === 'true',
      tags: formData.get('tags') ? (formData.get('tags') as string).split(',').map(tag => tag.trim()) : [],
      categoryIds: formData.getAll('categoryIds') as string[]
    };
    
    const validatedData = createPostSchema.parse(rawData);
    
    // Get author ID from session (implement your auth logic)
    const authorId = await getCurrentUserId();
    if (!authorId) {
      throw new Error('Unauthorized');
    }
    
    const slug = validatedData.title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    
    const post = await prisma.post.create({
      data: {
        ...validatedData,
        slug,
        authorId,
        categories: {
          create: validatedData.categoryIds.map(categoryId => ({
            category: { connect: { id: categoryId } }
          }))
        }
      }
    });
    
    // Revalidate relevant paths
    revalidatePath('/blog');
    revalidatePath('/dashboard/posts');
    revalidateTag('posts');
    
    redirect(\`/blog/\${post.slug}\`);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        error: 'Validation failed',
        details: error.errors
      };
    }
    
    console.error('Create post error:', error);
    return {
      error: 'Failed to create post'
    };
  }
}

export async function updatePost(id: string, formData: FormData) {
  try {
    const rawData = {
      title: formData.get('title') as string || undefined,
      content: formData.get('content') as string || undefined,
      excerpt: formData.get('excerpt') as string || undefined,
      published: formData.has('published') ? formData.get('published') === 'true' : undefined,
      tags: formData.has('tags') ? (formData.get('tags') as string).split(',').map(tag => tag.trim()) : undefined
    };
    
    // Remove undefined values
    const cleanData = Object.fromEntries(
      Object.entries(rawData).filter(([_, value]) => value !== undefined)
    );
    
    const validatedData = updatePostSchema.parse(cleanData);
    
    // Check authorization
    const authorId = await getCurrentUserId();
    const post = await prisma.post.findUnique({ where: { id } });
    
    if (!post || (post.authorId !== authorId && !await isAdmin(authorId))) {
      throw new Error('Unauthorized');
    }
    
    const updatedPost = await prisma.post.update({
      where: { id },
      data: validatedData
    });
    
    revalidatePath(\`/blog/\${updatedPost.slug}\`);
    revalidatePath('/blog');
    revalidateTag('posts');
    
    return { success: true, post: updatedPost };
    
  } catch (error) {
    console.error('Update post error:', error);
    return {
      error: 'Failed to update post'
    };
  }
}

export async function deletePost(id: string) {
  try {
    const authorId = await getCurrentUserId();
    const post = await prisma.post.findUnique({ where: { id } });
    
    if (!post || (post.authorId !== authorId && !await isAdmin(authorId))) {
      throw new Error('Unauthorized');
    }
    
    await prisma.post.delete({ where: { id } });
    
    revalidatePath('/blog');
    revalidatePath('/dashboard/posts');
    revalidateTag('posts');
    
    return { success: true };
    
  } catch (error) {
    console.error('Delete post error:', error);
    return {
      error: 'Failed to delete post'
    };
  }
}

export async function toggleLike(postId: string) {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      throw new Error('Unauthorized');
    }
    
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId
        }
      }
    });
    
    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id }
      });
    } else {
      await prisma.like.create({
        data: { userId, postId }
      });
    }
    
    revalidatePath(\`/blog/[slug]\`);
    revalidateTag(\`post-\${postId}\`);
    
    return { success: true };
    
  } catch (error) {
    console.error('Toggle like error:', error);
    return {
      error: 'Failed to toggle like'
    };
  }
}

// Helper functions (implement based on your auth system)
async function getCurrentUserId(): Promise<string | null> {
  // Implement your authentication logic
  // This could use NextAuth, Clerk, or custom auth
  return 'user-id'; // Placeholder
}

async function isAdmin(userId: string | null): Promise<boolean> {
  if (!userId) return false;
  
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true }
  });
  
  return user?.role === 'ADMIN';
}`}
          />
        </div>

        {/* Drizzle ORM Alternative */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🐉 Drizzle ORM Alternative
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Schema Definition</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/schema.ts
import { pgTable, text, timestamp, boolean, integer, uuid, index, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').unique().notNull(),
  name: text('name'),
  avatar: text('avatar'),
  role: text('role', { enum: ['USER', 'ADMIN', 'MODERATOR'] }).default('USER').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
}, (table) => {
  return {
    emailIdx: index('users_email_idx').on(table.email)
  };
});

// Posts table
export const posts = pgTable('posts', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  content: text('content'),
  excerpt: text('excerpt'),
  slug: text('slug').unique().notNull(),
  published: boolean('published').default(false).notNull(),
  featuredImg: text('featured_img'),
  authorId: uuid('author_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
}, (table) => {
  return {
    publishedIdx: index('posts_published_idx').on(table.published),
    authorIdx: index('posts_author_idx').on(table.authorId),
    createdAtIdx: index('posts_created_at_idx').on(table.createdAt),
    slugIdx: index('posts_slug_idx').on(table.slug)
  };
});

// Comments table
export const comments = pgTable('comments', {
  id: uuid('id').defaultRandom().primaryKey(),
  content: text('content').notNull(),
  authorId: uuid('author_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  postId: uuid('post_id').references(() => posts.id, { onDelete: 'cascade' }).notNull(),
  parentId: uuid('parent_id').references(() => comments.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
}, (table) => {
  return {
    postIdx: index('comments_post_idx').on(table.postId),
    authorIdx: index('comments_author_idx').on(table.authorId)
  };
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
  comments: many(comments)
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id]
  }),
  comments: many(comments)
}));

export const commentsRelations = relations(comments, ({ one, many }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id]
  }),
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id]
  }),
  parent: one(comments, {
    fields: [comments.parentId],
    references: [comments.id]
  }),
  replies: many(comments)
}));

// Types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Database Client</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/db.ts
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;

// Disable prefetch as it's not supported for "Transaction" pool mode
const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

// Query examples
import { eq, desc, and, like, count } from 'drizzle-orm';
import { posts, users, comments } from './schema';

export class DrizzlePostService {
  // Get posts with author
  static async getPosts(limit = 10, offset = 0) {
    return await db
      .select({
        id: posts.id,
        title: posts.title,
        excerpt: posts.excerpt,
        slug: posts.slug,
        published: posts.published,
        createdAt: posts.createdAt,
        author: {
          id: users.id,
          name: users.name,
          email: users.email,
          avatar: users.avatar
        }
      })
      .from(posts)
      .innerJoin(users, eq(posts.authorId, users.id))
      .where(eq(posts.published, true))
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);
  }
  
  // Get single post with comments
  static async getPostWithComments(slug: string) {
    const [post] = await db
      .select()
      .from(posts)
      .innerJoin(users, eq(posts.authorId, users.id))
      .where(eq(posts.slug, slug));
    
    if (!post) return null;
    
    const postComments = await db
      .select({
        id: comments.id,
        content: comments.content,
        createdAt: comments.createdAt,
        parentId: comments.parentId,
        author: {
          id: users.id,
          name: users.name,
          avatar: users.avatar
        }
      })
      .from(comments)
      .innerJoin(users, eq(comments.authorId, users.id))
      .where(eq(comments.postId, post.posts.id))
      .orderBy(desc(comments.createdAt));
    
    return {
      ...post,
      comments: postComments
    };
  }
  
  // Create post
  static async createPost(data: NewPost) {
    const [newPost] = await db
      .insert(posts)
      .values(data)
      .returning();
    
    return newPost;
  }
  
  // Search posts
  static async searchPosts(query: string, limit = 10) {
    return await db
      .select({
        id: posts.id,
        title: posts.title,
        excerpt: posts.excerpt,
        slug: posts.slug,
        createdAt: posts.createdAt,
        author: {
          name: users.name,
          avatar: users.avatar
        }
      })
      .from(posts)
      .innerJoin(users, eq(posts.authorId, users.id))
      .where(
        and(
          eq(posts.published, true),
          like(posts.title, \`%\${query}%\`)
        )
      )
      .limit(limit);
  }
}`}
          />
        </div>

        {/* Performance & Best Practices */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Database Performance & Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Query Optimization</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use database indexes strategically</li>
                <li>• Implement pagination for large datasets</li>
                <li>• Use select() to fetch only needed fields</li>
                <li>• Implement query result caching</li>
                <li>• Use database-level constraints</li>
                <li>• Monitor slow queries</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Connection Management</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use connection pooling</li>
                <li>• Handle connection timeouts</li>
                <li>• Implement retry logic</li>
                <li>• Monitor connection usage</li>
                <li>• Use read replicas for scaling</li>
                <li>• Implement graceful shutdowns</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Security</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use parameterized queries (ORMs handle this)</li>
                <li>• Validate input data with schemas</li>
                <li>• Implement proper authorization</li>
                <li>• Use environment variables for secrets</li>
                <li>• Enable database audit logging</li>
                <li>• Regular security updates</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Development Workflow</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use migrations for schema changes</li>
                <li>• Implement database seeding</li>
                <li>• Test with realistic data</li>
                <li>• Use database transactions</li>
                <li>• Implement proper error handling</li>
                <li>• Monitor database performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}