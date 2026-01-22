// src/components/PostList.tsx
import React from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api"; // Adjust path as necessary
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Assuming Card components exist
import { Badge } from "@/components/ui/badge"; // Assuming Badge component exists

const PostList: React.FC = () => {
  const posts = useQuery(api.posts.getPostsForUser);

  if (posts === undefined) {
    return <div>Loading posts...</div>;
  }

  if (posts.length === 0) {
    return <div className="text-center text-gray-500">No posts yet. Start by creating one!</div>;
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostItem key={post._id} post={post} />
      ))}
    </div>
  );
};

interface PostItemProps {
  post: {
    _id: string;
    content: string;
    status: "draft" | "posted" | "failed";
    createdAt: number;
  };
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const postTargets = useQuery(api.posts.getPostTargetsForPost, { postId: post._id });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{post.content.substring(0, 50)}{post.content.length > 50 ? "..." : ""}</CardTitle>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>{new Date(post.createdAt).toLocaleString()}</span>
          <Badge variant={post.status === "posted" ? "success" : post.status === "failed" ? "destructive" : "default"}>
            {post.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {postTargets === undefined ? (
          <div>Loading targets...</div>
        ) : (
          <div className="space-y-2">
            <h4 className="text-md font-semibold">Publishing Targets:</h4>
            {postTargets.length === 0 ? (
              <p className="text-gray-400">No targets found.</p>
            ) : (
              <ul className="list-disc list-inside">
                {postTargets.map((target) => (
                  <li key={target._id} className="flex items-center space-x-2">
                    <span>{target.provider}:</span>
                    <Badge variant={target.status === "success" ? "success" : target.status === "failed" ? "destructive" : "default"}>
                      {target.status}
                    </Badge>
                    {target.externalPostId && (
                      <span className="text-xs text-gray-400">(ID: {target.externalPostId})</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PostList;
