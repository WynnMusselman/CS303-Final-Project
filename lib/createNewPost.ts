// File added by Jess

"use server";

import getCollection, { POSTS_COLLECTION } from "@/db";
import { getPostAuthorUsername } from "@/lib/posts";
import { removeLeadingHash, trimText } from "@/lib/postText";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {PostReaction} from "@/app/types/PostProps";

export default async function createNewPost(title: string, content: string, tag: string) {
    if (typeof title !== "string" || typeof content !== "string" || typeof tag !== "string") {
        return { error: "Enter a title and content." };
    }

    const cleanTitle = trimText(title);
    const cleanContent = trimText(content);

    // Use the signed-in user's ID before saving a post.
    const session = await auth();
    const user = session?.user;
    const userId = user?.id;

    if (!userId) {
        redirect("/Login");
    }

    if (!cleanTitle || !cleanContent) {
        return { error: "Enter a title and content." };
    }

    // Require one space between tags and reject spaces at either end.
    if (tag.startsWith(" ") || tag.endsWith(" ") || tag.includes("  ")) {
        return { error: "Use exactly one space between tags, with no spaces at the start or end." };
    }

    const tags: string[] = [];
    const allowed = "abcdefghijklmnopqrstuvwxyz0123456789-_";
    let token = "";

    // Add a trailing space so the loop processes the final tag too.
    for (const character of tag + " ") {
        if (character !== " ") {
            token += character;
        } else if (token !== "") {
            if (!token.startsWith("#") || token.length === 1) {
                return { error: "Start each tag with # followed by a name. Spaces go between tags." };
            }

            const name = removeLeadingHash(token);
            for (const tagCharacter of name) {
                if (!allowed.includes(tagCharacter)) {
                    return { error: "Use lowercase letters, numbers, hyphens, or underscores in each tag." };
                }
            }

            tags.push(name);
            token = "";
        }
    }

    // Use the profile name for the author and the session ID for ownership.
    const username = await getPostAuthorUsername(userId);
    if (!username) {
        redirect("/CreateProfile");
    }

    const posts = await getCollection(POSTS_COLLECTION);
    const result = await posts.insertOne({
        username: username,
        title: cleanTitle,
        content: cleanContent,
        tags: tags,
        likes: 0,
        dislikes: 0,
    });

    if (!result.acknowledged) {
        throw new Error("MongoDB did not acknowledge the insert");
    }

    return { id: result.insertedId.toHexString() };
}