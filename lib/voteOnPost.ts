// File added by Jess

"use server";

import { ObjectId } from "mongodb";
import { auth } from "@/auth";
import getCollection, { POSTS_COLLECTION } from "@/db";
import { getReactionSummary } from "@/lib/posts";
import type { PostReaction } from "@/app/types/PostProps";

export default async function voteOnPost(postId: string, reaction: PostReaction) {
    // Read the account ID from the server session before saving a vote.
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) {
        return { error: "Sign in to vote on a post." };
    }

    if (reaction !== "like" && reaction !== "dislike") {
        return { error: "Choose Like or Dislike." };
    }

    if (typeof postId !== "string" || postId.length !== 24) {
        return { error: "Post not found." };
    }

    let id: ObjectId;
    try {
        id = new ObjectId(postId);
    } catch {
        return { error: "Post not found." };
    }

    const collection = await getCollection(POSTS_COLLECTION);

    // Update one field per account so another click replaces its earlier vote.
    const voteField = "reactions." + userId;
    const result = await collection.updateOne(
        { _id: id },
        { $set: { [voteField]: reaction } }
    );

    if (!result.acknowledged) {
        return { error: "Could not save your vote. Try again." };
    }

    const data = await collection.find({ _id: id }).toArray();
    const post = data[0];
    if (!post) {
        return { error: "Post not found." };
    }

    return {
        summary: getReactionSummary(post.likes, post.dislikes, post.reactions, userId),
    };
}