'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Simulate a database
let posts: { id: number; title: string; content: string; createdAt: string }[] = [
  {
    id: 1,
    title: 'Welcome to Server Actions',
    content: 'This is a sample post created with Server Actions.',
    createdAt: new Date().toISOString(),
  },
];

let comments: { id: number; postId: number; content: string; author: string; createdAt: string }[] = [
  {
    id: 1,
    postId: 1,
    content: 'Great post!',
    author: 'John Doe',
    createdAt: new Date().toISOString(),
  },
];

// Server Action: Create a new post (compatible with useFormState)
export async function createPost(prevState: any, formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    
    // Validation
    if (!title || !content) {
      return { error: 'Title and content are required' };
    }
    
    if (title.length < 3) {
      return { error: 'Title must be at least 3 characters long' };
    }
    
    // Simulate database insert
    const newPost = {
      id: posts.length + 1,
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
    
    posts.push(newPost);
    
    // Revalidate the posts page to show the new post
    revalidatePath('/server-actions');
    
    return { success: true, post: newPost };
  } catch (error) {
    return { error: 'Failed to create post' };
  }
}

// Server Action: Update a post
export async function updatePost(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  
  if (!title || !content) {
    throw new Error('Title and content are required');
  }
  
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) {
    throw new Error('Post not found');
  }
  
  posts[postIndex] = {
    ...posts[postIndex],
    title: title.trim(),
    content: content.trim(),
  };
  
  revalidatePath('/server-actions');
}

// Server Action: Delete a post
export async function deletePost(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) {
    throw new Error('Post not found');
  }
  
  posts.splice(postIndex, 1);
  
  // Also delete related comments
  comments = comments.filter(c => c.postId !== id);
  
  revalidatePath('/server-actions');
}

// Server Action: Add a comment (compatible with useFormState)
export async function addComment(prevState: any, formData: FormData) {
  try {
    const postId = parseInt(formData.get('postId') as string);
    const content = formData.get('content') as string;
    const author = formData.get('author') as string;
    
    if (!content || !author) {
      return { error: 'Content and author are required' };
    }
    
    if (content.length < 2) {
      return { error: 'Comment must be at least 2 characters long' };
    }
    
    const newComment = {
      id: comments.length + 1,
      postId,
      content: content.trim(),
      author: author.trim(),
      createdAt: new Date().toISOString(),
    };
    
    comments.push(newComment);
    
    revalidatePath('/server-actions');
    
    return { success: true, comment: newComment };
  } catch (error) {
    return { error: 'Failed to add comment' };
  }
}

// Server Action: Like a post (increment counter)
let likes: { [postId: number]: number } = { 1: 5 };

export async function likePost(formData: FormData) {
  const postId = parseInt(formData.get('postId') as string);
  
  if (!likes[postId]) {
    likes[postId] = 0;
  }
  
  likes[postId]++;
  
  revalidatePath('/server-actions');
  
  // Note: Server actions used in form actions should not return values
  // The return value is removed to fix TypeScript compatibility
}

// Server Action: Search posts
export async function searchPosts(formData: FormData) {
  const query = formData.get('query') as string;
  
  if (!query) {
    return posts;
  }
  
  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.content.toLowerCase().includes(query.toLowerCase())
  );
  
  return filteredPosts;
}

// Getter functions (these are not server actions, just regular functions)
export async function getPosts() {
  // Simulate database fetch delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return posts;
}

export async function getComments(postId?: number) {
  await new Promise(resolve => setTimeout(resolve, 50));
  return postId ? comments.filter(c => c.postId === postId) : comments;
}

export async function getLikes(postId: number) {
  return likes[postId] || 0;
}

// Server Action with redirect
export async function createPostAndRedirect(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  
  if (!title || !content) {
    throw new Error('Title and content are required');
  }
  
  const newPost = {
    id: posts.length + 1,
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  
  posts.push(newPost);
  
  // Redirect to the new post (this will cause a navigation)
  redirect(`/server-actions?created=${newPost.id}`);
}

// Server Action for file upload simulation (compatible with useFormState)
export async function uploadFile(prevState: any, formData: FormData) {
  try {
    const file = formData.get('file') as File;
    
    if (!file) {
      return { error: 'No file provided' };
    }
    
    // In a real app, you would save the file to storage
    // Here we just simulate the process
    const fileInfo = {
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    };
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    revalidatePath('/server-actions');
    
    return { success: true, fileInfo };
  } catch (error) {
    return { error: 'Failed to upload file' };
  }
}