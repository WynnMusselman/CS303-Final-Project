// File added by Jess

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { PostProps } from "@/app/types/PostProps";
import { StyledPostViewScreen } from "@/app/components/styles/PostScreens";

export default function PostDetails({ posts }: { posts: PostProps[] }) {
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
                    <p>{post.likes} likes · {post.dislikes} dislikes</p>
                </article>
            ) : (
                <h1>Post not found</h1>
            )}
        </StyledPostViewScreen>
    );
}