// Shared post type defined by Jess.

export type PostReaction = "like" | "dislike";

// Define the post fields used by the feed, detail page, and user profiles.
export type PostProps = {
    id: string | number;
    legacyId?: number;
    username: string;
    title: string;
    content: string;
    tags: string[];
    likes: number;
    dislikes: number;
    viewerReaction?: PostReaction;
};