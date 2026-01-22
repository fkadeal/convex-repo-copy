import React, { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const CreatePostForm: React.FC = () => {
  const [content, setContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const createPost = useMutation(api.posts.createPost);

  const handlePlatformChange = (platform: string, checked: boolean) => {
    if (checked) {
      setSelectedPlatforms((prev) => [...prev, platform]);
    } else {
      setSelectedPlatforms((prev) => prev.filter((p) => p !== platform));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!content.trim()) {
      setError("Post content cannot be empty.");
      setLoading(false);
      return;
    }
    if (selectedPlatforms.length === 0) {
      setError("Please select at least one platform to publish to.");
      setLoading(false);
      return;
    }

    try {
      await createPost({ content, targets: selectedPlatforms });
      setSuccess("Post created successfully! Check status for publishing updates.");
      setContent("");
      setSelectedPlatforms([]);
    } catch (err: any) {
      console.error("Failed to create post:", err);
      setError(err.message || "Failed to create post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <h3 className="text-xl font-semibold mb-4">Create New Post</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="post-content">What's on your mind?</Label>
          <Textarea
            id="post-content"
            placeholder="Write your post here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            className="mt-1"
          />
        </div>
        <div>
          <Label>Publish to:</Label>
          <div className="flex flex-col space-y-2 mt-1">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="platform-reddit"
                checked={selectedPlatforms.includes("reddit")}
                onCheckedChange={(checked) => handlePlatformChange("reddit", checked as boolean)}
              />
              <Label htmlFor="platform-reddit">Reddit</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="platform-twitter"
                checked={selectedPlatforms.includes("twitter")}
                onCheckedChange={(checked) => handlePlatformChange("twitter", checked as boolean)}
              />
              <Label htmlFor="platform-twitter">Twitter</Label>
            </div>
          </div>
        </div>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
        <Button type="submit" disabled={loading || !content.trim() || selectedPlatforms.length === 0}>
          {loading ? "Publishing..." : "Publish Post"}
        </Button>
      </form>
    </div>
  );
};

export default CreatePostForm;
