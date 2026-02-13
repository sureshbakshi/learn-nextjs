'use client';

import { deletePost, likePost } from '@/app/actions';
import CommentForm from './CommentForm';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

interface Comment {
  id: number;
  postId: number;
  content: string;
  author: string;
  createdAt: string;
}

interface PostListProps {
  posts: Post[];
  comments: Comment[];
}

function DeleteButton({ postId }: { postId: number }) {
  return (
    <form action={deletePost} className="inline">
      <input type="hidden" name="id" value={postId} />
      <button
        type="submit"
        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm"
        onClick={(e) => {
          if (!confirm('Are you sure you want to delete this post?')) {
            e.preventDefault();
          }
        }}
      >
        Delete
      </button>
    </form>
  );
}

function LikeButton({ postId }: { postId: number }) {
  return (
    <form action={likePost} className="inline">
      <input type="hidden" name="postId" value={postId} />
      <button
        type="submit"
        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm flex items-center space-x-1"
      >
        <span>❤️</span>
        <span>Like</span>
      </button>
    </form>
  );
}

export default function PostList({ posts, comments }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No posts yet. Create your first post above!
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {posts.map((post) => {
        const postComments = comments.filter(c => c.postId === post.id);
        
        return (
          <div key={post.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  {post.content}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Created: {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex space-x-2 ml-4">
                <LikeButton postId={post.id} />
                <DeleteButton postId={post.id} />
              </div>
            </div>
            
            {/* Comments Section */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                Comments ({postComments.length})
              </h4>
              
              {postComments.length > 0 && (
                <div className="space-y-3 mb-4">
                  {postComments.map((comment) => (
                    <div key={comment.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-sm text-gray-800 dark:text-gray-200 mb-1">
                            {comment.content}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            By {comment.author} • {new Date(comment.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Add Comment Form */}
              <CommentForm postId={post.id} />
            </div>
          </div>
        );
      })}
    </div>
  );
}