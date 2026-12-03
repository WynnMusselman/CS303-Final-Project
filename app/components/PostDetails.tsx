"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { PostProps } from "@/app/types/PostProps";
import styles from "@/app/posts.module.css";

export default function PostDetails({ posts }: { posts: PostProps[] }) {
    const { id } = useParams();
    const post = posts.find((item) =>
        item.id === id ||
        (item.legacyId !== undefined && `${item.legacyId}` === id)
    );

    return (
        <main className={styles.screen}>
            <Link className={styles.button} href="/">Back to Feed</Link>

            {post ? (
                <article className={styles.detail}>
                    <h1>{post.title}</h1>
                    <p>By {post.username}</p>
                    <p className={styles.postContent}>{post.content}</p>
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
        </main>
    );
}