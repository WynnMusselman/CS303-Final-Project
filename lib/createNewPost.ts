"use server";

import getCollection, { POSTS_COLLECTION } from "@/db";
import { removeLeadingHash, trimText } from "@/lib/postText";

export default async function createNewPost(title: string, content: string, tag: string) {
    if (typeof title !== "string" || typeof content !== "string" || typeof tag !== "string") {
        return { error: "Enter a title and content." };
    }

    const cleanTitle = trimText(title);
    const cleanContent = trimText(content);

    if (!cleanTitle || !cleanContent) {
        return { error: "Enter a title and content." };
    }

    const tagText = removeLeadingHash(tag);
    const allowed = "abcdefghijklmnopqrstuvwxyz0123456789-_";

    if (tag === "#") {
        return { error: "Enter a tag after #, or leave the field blank." };
    }

    for (const character of tagText) {
        if (!allowed.includes(character)) {
            return { error: "Use lowercase letters, numbers, hyphens, or underscores. No spaces." };
        }
    }

    const posts = await getCollection(POSTS_COLLECTION);
    const result = await posts.insertOne({
        username: "guest",
        title: cleanTitle,
        content: cleanContent,
        tags: tagText ? [tagText] : [],
        likes: 0,
        dislikes: 0,
    });

    if (!result.acknowledged) {
        throw new Error("MongoDB did not acknowledge the insert");
    }

    return { id: result.insertedId.toHexString() };
}