import { Suspense } from 'react';
import { getPosts, getComments, getLikes } from '@/app/actions';
import CodeBlock from '@/components/ui/CodeBlock';
import PostForm from '@/components/examples/PostForm';
import PostList from '@/components/examples/PostList';
import CommentForm from '@/components/examples/CommentForm';
import FileUploadForm from '@/components/examples/FileUploadForm';

export const metadata = {
  title: 'Server Actions | Next.js Learning',
  description: 'Learn how to use Server Actions for form handling and server-side mutations in Next.js',
};

export default async function ServerActionsPage() {
  const posts = await getPosts();
  const comments = await getComments();
  
  const basicServerActionCode = `// app/actions.ts
'use server';

import { revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  
  // Validation
  if (!title || !content) {
    throw new Error('Title and content are required');
  }
  
  // Database operation (simulated)
  const newPost = {
    id: Date.now(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  
  // Save to database...
  await savePost(newPost);
  
  // Revalidate the page to show new data
  revalidatePath('/posts');
}`;

  const formUsageCode = `// components/PostForm.tsx
import { createPost } from '@/app/actions';

export default function PostForm() {
  return (
    <form action={createPost}>
      <input 
        name="title" 
        placeholder="Post title" 
        required 
      />
      <textarea 
        name="content" 
        placeholder="Post content" 
        required 
      />
      <button type="submit">
        Create Post
      </button>
    </form>
  );
}`;

  const advancedUsageCode = `// Advanced usage with useFormState and useFormStatus
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { createPost } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Creating...' : 'Create Post'}
    </button>
  );
}

export default function AdvancedForm() {
  const [state, formAction] = useFormState(createPost, null);
  
  return (
    <form action={formAction}>
      <input name="title" placeholder="Title" />
      <textarea name="content" placeholder="Content" />
      <SubmitButton />
      {state?.error && (
        <div className="error">{state.error}</div>
      )}
    </form>
  );
}`;

  const pitfallsCode = `// ❌ COMMON PITFALLS

// 1. Forgetting 'use server' directive
export async function badAction(formData: FormData) {
  // This won't work as a server action!
  const data = formData.get('data');
  // ...
}

// 2. Not revalidating after mutations
'use server';
export async function updateData(formData: FormData) {
  await updateDatabase(formData);
  // Missing: revalidatePath('/path');
  // UI won't update!
}

// 3. Using client-only APIs
'use server';
export async function clientAction() {
  // This will fail!
  localStorage.setItem('key', 'value');
  window.location.href = '/somewhere';
}

// ✅ CORRECT APPROACHES

// 1. Proper server action
'use server';
export async function goodAction(formData: FormData) {
  const data = formData.get('data');
  await saveToDatabase(data);
  revalidatePath('/path');
}

// 2. Client-side navigation after server action
'use server';
export async function actionWithRedirect(formData: FormData) {
  await processData(formData);
  redirect('/success'); // Use Next.js redirect
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Server Actions
        </h1>
        
        <div className="prose prose-lg dark:prose-invert mb-8">
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Server Actions enable you to run server-side code directly from client components, 
            eliminating the need for separate API routes for simple mutations.
          </p>
        </div>

        {/* Key Concepts */}
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-purple-800 dark:text-purple-200 mb-4">
            Key Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                ⚡ What are Server Actions?
              </h3>
              <ul className="text-sm text-purple-600 dark:text-purple-400 space-y-1">
                <li>• Functions that run on the server</li>
                <li>• Can be called directly from forms</li>
                <li>• Marked with 'use server' directive</li>
                <li>• Progressive enhancement ready</li>
                <li>• Built-in CSRF protection</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                🛠️ Use Cases
              </h3>
              <ul className="text-sm text-purple-600 dark:text-purple-400 space-y-1">
                <li>• Form submissions</li>
                <li>• Database mutations</li>
                <li>• File uploads</li>
                <li>• Authentication</li>
                <li>• Data revalidation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Basic Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Basic Server Action
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Server Actions are defined with the 'use server' directive and can be used directly in form actions.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={basicServerActionCode}
                title="Server Action Definition"
                language="typescript"
              />
            </div>
            <div>
              <CodeBlock 
                code={formUsageCode}
                title="Using in Forms"
                language="tsx"
              />
            </div>
          </div>
        </section>

        {/* Live Examples */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Live Examples
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Post Creation Form */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Create Post
              </h3>
              <PostForm />
            </div>
            
            {/* File Upload Form */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                File Upload
              </h3>
              <FileUploadForm />
            </div>
          </div>
        </section>

        {/* Posts List */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Posts (Server-Side Rendered)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            This list is rendered on the server and automatically updates when Server Actions modify the data.
          </p>
          
          <Suspense fallback={<div className="text-gray-500">Loading posts...</div>}>
            <PostList posts={posts} comments={comments} />
          </Suspense>
        </section>

        {/* Advanced Usage */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Advanced Usage with Hooks
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Use useFormState and useFormStatus for enhanced user experience with loading states and error handling.
          </p>
          
          <CodeBlock 
            code={advancedUsageCode}
            title="Advanced Form Handling"
            language="tsx"
          />
        </section>

        {/* Common Pitfalls */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ⚠️ Common Pitfalls
          </h2>
          
          <CodeBlock 
            code={pitfallsCode}
            title="Pitfalls and Solutions"
            language="typescript"
          />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            🎯 Best Practices
          </h2>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
            <ul className="space-y-3 text-green-800 dark:text-green-200">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Always include 'use server' directive at the top of server action files</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use revalidatePath() or revalidateTag() after data mutations</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Validate form data on the server side for security</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Handle errors gracefully with try-catch blocks</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use TypeScript for better type safety with FormData</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Consider progressive enhancement for better accessibility</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <a 
            href="/streaming-suspense" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Streaming & Suspense
          </a>
          <a 
            href="/middleware-edge" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Next: Middleware & Edge →
          </a>
        </div>
      </div>
    </div>
  );
}