import PostDetails from "@/app/components/PostDetails";
import { getAllPosts } from "@/lib/posts";
export const dynamic = "force-dynamic";

export default async function PostPage() {
    const posts = await getAllPosts();
    return <PostDetails posts={posts} />;
}