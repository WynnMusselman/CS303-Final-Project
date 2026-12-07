// File added by Jess

import getCollection, { POSTS_COLLECTION } from "@/db";
import type { PostProps, PostReaction } from "@/app/types/PostProps";

export function getReactionSummary(
    savedLikes: number | undefined,
    savedDislikes: number | undefined,
    savedReactions: { [userId: string]: PostReaction } | undefined,
    viewerId?: string
) {
    let likes = savedLikes || 0;
    let dislikes = savedDislikes || 0;
    const reactions = savedReactions || {};

    // Add saved votes to the counts that were already on the post.
    for (const entry of Object.entries(reactions)) {
        const reaction = entry[1];
        if (reaction === "like") {
            likes += 1;
        } else if (reaction === "dislike") {
            dislikes += 1;
        }
    }

    return {
        likes,
        dislikes,
        viewerReaction: viewerId ? reactions[viewerId] : undefined,
    };
}

export async function getAllPosts(viewerId?: string): Promise<PostProps[]> {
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
        ...getReactionSummary(post.likes, post.dislikes, post.reactions, viewerId),
    }));
}