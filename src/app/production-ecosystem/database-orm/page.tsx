import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function DatabaseORMPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/production-ecosystem" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Production Ecosystem
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            💾 Database Integration & ORM
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master database integration using Prisma and Drizzle ORM for type-safe, scalable data management.
          </p>
        </div>

        {/* Prisma Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔧 Prisma Setup & Configuration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Installation</h3>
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
npx prisma migrate dev --name init`}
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
  posts     Post[]
  comments  Comment[]
  likes     Like[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Post {
  id        String    @id @default(cuid())
  title     String
  content   String?
  excerpt   String?
  slug      String    @unique
  published Boolean   @default(false)
  featured  Boolean   @default(false)
  views     Int       @default(0)
  author    User      @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  String
  category  Category? @relation(fields: [categoryId], references: [id])
  categoryId String?
  tags      Tag[]
  comments  Comment[]
  likes     Like[]
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  @@map("posts")
}

model Category {
  id          String @id @default(cuid())
  name        String @unique
  description String?
  slug        String @unique
  posts       Post[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("categories")
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  posts Post[]
  createdAt DateTime @default(now())

  @@map("tags")
}

model Comment {
  id       String @id @default(cuid())
  content  String
  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId String
  post     Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("comments")
}

model Like {
  id       String @id @default(cuid())
  user     User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId   String
  post     Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId   String
  createdAt DateTime @default(now())

  @@unique([userId, postId])
  @@map("likes")
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Database Client Setup</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    errorFormat: 'pretty',
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Connection helper
export async function connectDB() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

// Graceful shutdown
export async function disconnectDB() {
  await prisma.$disconnect();
}`}
          />
        </div>

        {/* Data Access Layer */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🏗️ Data Access Layer & Repository Pattern
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Base Repository</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/repositories/base.repository.ts
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export abstract class BaseRepository<T, CreateInput, UpdateInput> {
  protected abstract model: any;

  async findById(id: string, include?: any): Promise<T | null> {
    return this.model.findUnique({
      where: { id },
      include,
    });
  }

  async findMany(options: {
    where?: any;
    orderBy?: any;
    take?: number;
    skip?: number;
    include?: any;
  } = {}): Promise<T[]> {
    return this.model.findMany(options);
  }

  async create(data: CreateInput, include?: any): Promise<T> {
    return this.model.create({
      data,
      include,
    });
  }

  async update(id: string, data: UpdateInput, include?: any): Promise<T> {
    return this.model.update({
      where: { id },
      data,
      include,
    });
  }

  async delete(id: string): Promise<T> {
    return this.model.delete({
      where: { id },
    });
  }

  async count(where?: any): Promise<number> {
    return this.model.count({ where });
  }

  async exists(where: any): Promise<boolean> {
    const count = await this.model.count({ where });
    return count > 0;
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">User Repository</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/repositories/user.repository.ts
import { prisma } from '@/lib/prisma';
import { BaseRepository } from './base.repository';
import { User, Prisma } from '@prisma/client';

type UserWithPosts = Prisma.UserGetPayload<{
  include: { posts: true; _count: { select: { posts: true; comments: true; likes: true } } }
}>;

type CreateUserInput = Prisma.UserCreateInput;
type UpdateUserInput = Prisma.UserUpdateInput;

export class UserRepository extends BaseRepository<User, CreateUserInput, UpdateUserInput> {
  protected model = prisma.user;

  async findByEmail(email: string): Promise<User | null> {
    return this.model.findUnique({
      where: { email },
    });
  }

  async findWithPosts(id: string): Promise<UserWithPosts | null> {
    return this.model.findUnique({
      where: { id },
      include: {
        posts: {
          where: { published: true },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            posts: true,
            comments: true,
            likes: true,
          },
        },
      },
    });
  }

  async findTopAuthors(limit: number = 10) {
    return this.model.findMany({
      take: limit,
      include: {
        _count: {
          select: {
            posts: { where: { published: true } },
          },
        },
      },
      orderBy: {
        posts: {
          _count: 'desc',
        },
      },
    });
  }

  async searchUsers(query: string, limit: number = 20): Promise<User[]> {
    return this.model.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { email: { contains: query, mode: 'insensitive' } },
        ],
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
    });
  }
}

// Export singleton instance
export const userRepository = new UserRepository();`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Post Repository</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/repositories/post.repository.ts
import { prisma } from '@/lib/prisma';
import { BaseRepository } from './base.repository';
import { Post, Prisma } from '@prisma/client';

type PostWithDetails = Prisma.PostGetPayload<{
  include: {
    author: true;
    category: true;
    tags: true;
    _count: { select: { comments: true; likes: true } };
  }
}>;

type CreatePostInput = Prisma.PostCreateInput;
type UpdatePostInput = Prisma.PostUpdateInput;

export class PostRepository extends BaseRepository<Post, CreatePostInput, UpdatePostInput> {
  protected model = prisma.post;

  async findBySlug(slug: string): Promise<PostWithDetails | null> {
    return this.model.findUnique({
      where: { slug },
      include: {
        author: true,
        category: true,
        tags: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });
  }

  async findPublished(options: {
    take?: number;
    skip?: number;
    categoryId?: string;
    authorId?: string;
    featured?: boolean;
  } = {}): Promise<PostWithDetails[]> {
    const { take = 10, skip = 0, categoryId, authorId, featured } = options;

    return this.model.findMany({
      where: {
        published: true,
        ...(categoryId && { categoryId }),
        ...(authorId && { authorId }),
        ...(featured !== undefined && { featured }),
      },
      include: {
        author: true,
        category: true,
        tags: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take,
      skip,
    });
  }

  async searchPosts(query: string, limit: number = 20): Promise<PostWithDetails[]> {
    return this.model.findMany({
      where: {
        published: true,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } },
          { excerpt: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        author: true,
        category: true,
        tags: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
    });
  }

  async incrementViews(id: string): Promise<void> {
    await this.model.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }

  async getPopularPosts(limit: number = 10): Promise<PostWithDetails[]> {
    return this.model.findMany({
      where: { published: true },
      include: {
        author: true,
        category: true,
        tags: true,
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
      orderBy: [
        { views: 'desc' },
        { createdAt: 'desc' },
      ],
      take: limit,
    });
  }
}

// Export singleton instance
export const postRepository = new PostRepository();`}
          />
        </div>

        {/* Service Layer */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Service Layer & Business Logic
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Post Service</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/services/post.service.ts
import { postRepository } from '@/lib/repositories/post.repository';
import { userRepository } from '@/lib/repositories/user.repository';
import { prisma } from '@/lib/prisma';
import { revalidatePath, revalidateTag } from 'next/cache';
import slugify from 'slugify';

export class PostService {
  static async createPost(data: {
    title: string;
    content: string;
    excerpt?: string;
    authorId: string;
    categoryId?: string;
    tagIds?: string[];
    published?: boolean;
    featured?: boolean;
  }) {
    const slug = slugify(data.title, { lower: true, strict: true });
    
    // Check if slug already exists
    const existingPost = await postRepository.findBySlug(slug);
    if (existingPost) {
      throw new Error('A post with this title already exists');
    }

    // Verify author exists
    const author = await userRepository.findById(data.authorId);
    if (!author) {
      throw new Error('Author not found');
    }

    const post = await prisma.post.create({
      data: {
        ...data,
        slug,
        ...(data.tagIds && {
          tags: {
            connect: data.tagIds.map(id => ({ id })),
          },
        }),
      },
      include: {
        author: true,
        category: true,
        tags: true,
      },
    });

    // Revalidate related pages
    revalidatePath('/posts');
    revalidatePath('/posts/' + post.slug);
    revalidateTag('posts');

    return post;
  }

  static async updatePost(id: string, data: {
    title?: string;
    content?: string;
    excerpt?: string;
    categoryId?: string;
    tagIds?: string[];
    published?: boolean;
    featured?: boolean;
  }) {
    const existingPost = await postRepository.findById(id);
    if (!existingPost) {
      throw new Error('Post not found');
    }

    let slug = existingPost.slug;
    if (data.title && data.title !== existingPost.title) {
      slug = slugify(data.title, { lower: true, strict: true });
      
      // Check if new slug already exists
      const slugExists = await postRepository.findBySlug(slug);
      if (slugExists && slugExists.id !== id) {
        throw new Error('A post with this title already exists');
      }
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        ...data,
        ...(data.title && { slug }),
        ...(data.tagIds && {
          tags: {
            set: data.tagIds.map(tagId => ({ id: tagId })),
          },
        }),
      },
      include: {
        author: true,
        category: true,
        tags: true,
      },
    });

    // Revalidate related pages
    revalidatePath('/posts');
    revalidatePath('/posts/' + post.slug);
    revalidateTag('posts');

    return post;
  }

  static async deletePost(id: string, userId: string) {
    const post = await postRepository.findById(id, { author: true });
    if (!post) {
      throw new Error('Post not found');
    }

    // Check if user is the author
    if (post.authorId !== userId) {
      throw new Error('Unauthorized: You can only delete your own posts');
    }

    await postRepository.delete(id);

    // Revalidate related pages
    revalidatePath('/posts');
    revalidateTag('posts');

    return { success: true };
  }

  static async likePost(postId: string, userId: string) {
    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
      return { liked: false };
    } else {
      // Like
      await prisma.like.create({
        data: {
          userId,
          postId,
        },
      });
      return { liked: true };
    }
  }

  static async getPostStats(postId: string) {
    const stats = await prisma.post.findUnique({
      where: { id: postId },
      select: {
        views: true,
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    });

    return stats;
  }
}`}
          />
        </div>

        {/* Drizzle Alternative */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🐉 Drizzle ORM Alternative
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Installation & Setup</h3>
          <CodeBlock 
            language="bash"
            code={`# Install Drizzle
npm install drizzle-orm
npm install -D drizzle-kit

# For PostgreSQL
npm install pg
npm install -D @types/pg`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Schema Definition</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/db/schema.ts
import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  primaryKey,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable('users', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: text('email').notNull().unique(),
  name: text('name'),
  avatar: text('avatar'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const posts = pgTable('posts', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text('title').notNull(),
  content: text('content'),
  excerpt: text('excerpt'),
  slug: text('slug').notNull().unique(),
  published: boolean('published').default(false).notNull(),
  featured: boolean('featured').default(false).notNull(),
  views: integer('views').default(0).notNull(),
  authorId: text('author_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  categoryId: text('category_id').references(() => categories.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const categories = pgTable('categories', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull().unique(),
  description: text('description'),
  slug: text('slug').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [posts.categoryId],
    references: [categories.id],
  }),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  posts: many(posts),
}));`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Database Client</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/db/index.ts
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });

// Type exports
export type User = typeof schema.users.$inferSelect;
export type NewUser = typeof schema.users.$inferInsert;
export type Post = typeof schema.posts.$inferSelect;
export type NewPost = typeof schema.posts.$inferInsert;`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Drizzle Queries</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/queries/posts.ts
import { db } from '@/lib/db';
import { posts, users, categories } from '@/lib/db/schema';
import { eq, desc, and, or, ilike } from 'drizzle-orm';

export async function getPostBySlug(slug: string) {
  const result = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      excerpt: posts.excerpt,
      slug: posts.slug,
      published: posts.published,
      views: posts.views,
      createdAt: posts.createdAt,
      author: {
        id: users.id,
        name: users.name,
        email: users.email,
        avatar: users.avatar,
      },
      category: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      },
    })
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id))
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(eq(posts.slug, slug))
    .limit(1);

  return result[0] || null;
}

export async function getPublishedPosts(limit: number = 10, offset: number = 0) {
  return db
    .select({
      id: posts.id,
      title: posts.title,
      excerpt: posts.excerpt,
      slug: posts.slug,
      views: posts.views,
      createdAt: posts.createdAt,
      author: {
        id: users.id,
        name: users.name,
        avatar: users.avatar,
      },
      category: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      },
    })
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id))
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(eq(posts.published, true))
    .orderBy(desc(posts.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function searchPosts(query: string) {
  return db
    .select()
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id))
    .where(
      and(
        eq(posts.published, true),
        or(
          ilike(posts.title, '%' + query + '%'),
          ilike(posts.content, '%' + query + '%')
        )
      )
    )
    .orderBy(desc(posts.createdAt));
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Database Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use database indexes for frequently queried fields</li>
                <li>• Implement pagination for large datasets</li>
                <li>• Use select() to fetch only needed fields</li>
                <li>• Optimize N+1 queries with includes/joins</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Security</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Always validate input data</li>
                <li>• Use parameterized queries (built-in with ORMs)</li>
                <li>• Implement proper authentication checks</li>
                <li>• Use environment variables for secrets</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Maintainability</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use migrations for schema changes</li>
                <li>• Implement proper error handling</li>
                <li>• Write database seeds for development</li>
                <li>• Use TypeScript for type safety</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Scalability</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Implement connection pooling</li>
                <li>• Use read replicas for read-heavy workloads</li>
                <li>• Cache frequently accessed data</li>
                <li>• Monitor query performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}