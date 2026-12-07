// File added by Jess

import getCollection, { POSTS_COLLECTION } from "@/db";
import type { PostProps } from "@/app/types/PostProps";

export async function getAllPosts(): Promise<PostProps[]> {
    const collection = await getCollection(POSTS_COLLECTION);
    const data = await collection.find().toArray();

    // Convert MongoDB IDs to strings for links and fill in missing fields on older posts.
    return data.reverse().map((post) => ({
        id: post._id.toHexString(),
        legacyId: typeof post.id === "number" ? post.id : undefined,
        username: post.username || "guest",
        title: post.title,
        content: post.content,
        tags: post.tags || [],
        likes: post.likes || 0,
        dislikes: post.dislikes || 0,
    }));
}