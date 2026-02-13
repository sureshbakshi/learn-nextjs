'use client';

import { useFormStatus } from 'react-dom';
import { addComment } from '@/app/actions';
import { useRef } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button 
      type="submit" 
      disabled={pending}
      className={`px-4 py-2 rounded font-medium transition-colors ${
        pending
          ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
          : 'bg-green-500 hover:bg-green-600 text-white'
      }`}
    >
      {pending ? 'Adding...' : 'Add Comment'}
    </button>
  );
}

interface CommentFormProps {
  postId: number;
}

export default function CommentForm({ postId }: CommentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  
  async function handleSubmit(formData: FormData) {
    const result = await addComment(null, formData);
    if (result.success) {
      formRef.current?.reset();
    }
  }
  
  return (
    <form ref={formRef} action={handleSubmit} className="space-y-3">
      <input type="hidden" name="postId" value={postId} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <input
            type="text"
            name="author"
            placeholder="Your name"
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-600 dark:text-white"
          />
        </div>
        <div>
          <input
            type="text"
            name="content"
            placeholder="Add a comment..."
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-600 dark:text-white"
          />
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <SubmitButton />
      </div>
    </form>
  );
}