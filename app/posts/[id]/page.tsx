// File added by Jess

import PostDetails from "@/app/components/PostDetails";
import { getAllPosts } from "@/lib/posts";
export const dynamic = "force-dynamic";

// Fetch posts on the server so PostDetails can find the one requested in the URL.
export default async function PostPage() {
    const posts = await getAllPosts();
    return <PostDetails posts={posts} />;
}