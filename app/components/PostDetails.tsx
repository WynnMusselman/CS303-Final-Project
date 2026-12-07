// File added by Jess

"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { PostProps, PostReaction } from "@/app/types/PostProps";
import { StyledPostViewScreen } from "@/app/components/styles/PostScreens";
import voteOnPost from "@/lib/voteOnPost";

function PostReactions({ post, canVote }: { post: PostProps; canVote: boolean }) {
    const [summary, setSummary] = useState({
        likes: post.likes,
        dislikes: post.dislikes,
        viewerReaction: post.viewerReaction,
    });
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState("");

    async function saveReaction(reaction: PostReaction) {
        if (isSaving) return;

        setIsSaving(true);
        setMessage("");

        try {
            const result = await voteOnPost(`${post.id}`, reaction);

            // Refresh the counts and selected vote from the server response.
            if (result.summary) {
                setSummary(result.summary);
            } else {
                setMessage(result.error);
            }
        } catch {
            setMessage("Could not save your vote. Try again.");
        }

        setIsSaving(false);
    }

    return (
        <>
            <p>{summary.likes} likes · {summary.dislikes} dislikes</p>

            {canVote && (
                <div>
                    <button
                        type="button"
                        className="button"
                        aria-label="Like"
                        aria-pressed={summary.viewerReaction === "like"}
                        disabled={isSaving}
                        onClick={() => saveReaction("like")}
                    >
                        {summary.viewerReaction === "like" ? "Liked" : "Like"}
                    </button>{" "}
                    <button
                        type="button"
                        className="button"
                        aria-label="Dislike"
                        aria-pressed={summary.viewerReaction === "dislike"}
                        disabled={isSaving}
                        onClick={() => saveReaction("dislike")}
                    >
                        {summary.viewerReaction === "dislike" ? "Disliked" : "Dislike"}
                    </button>
                </div>
            )}

            {message && <p role="alert">{message}</p>}
        </>
    );
}

export default function PostDetails({
                                        posts,
                                        canVote,
                                    }: {
    posts: PostProps[];
    canVote: boolean;
}) {
    const { id } = useParams();
    // Match the URL ID against the MongoDB ID or the old numeric ID used by earlier posts.
    const post = posts.find((item) =>
        item.id === id ||
        (item.legacyId !== undefined && `${item.legacyId}` === id)
    );

    return (
        <StyledPostViewScreen>
            <Link className="button" href="/">Back to Feed</Link>

            {post ? (
                <article className="detail">
                    <h1>{post.title}</h1>
                    <p>By {post.username}</p>
                    <p className="postContent">{post.content}</p>
                    {post.tags.length > 0 && (
                        <p>
                            {post.tags.map((tag, index) => (
                                <span key={index}>#{tag} </span>
                            ))}
                        </p>
                    )}
                    <PostReactions key={post.id} post={post} canVote={canVote} />
                </article>
            ) : (
                <h1>Post not found</h1>
            )}
        </StyledPostViewScreen>
    );
}