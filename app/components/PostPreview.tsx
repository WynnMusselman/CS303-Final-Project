import Link from "next/link";
import type { PostProps } from "@/app/types/PostProps";
import styles from "@/app/posts.module.css";
import { copyText } from "@/lib/postText";

export default function PostPreview({ post }: { post: PostProps }) {
    const preview = post.content.length > 140
        ? copyText(post.content, 0, 140) + "…"
        : post.content;

    return (
        <Link className={styles.postCard} href={"/posts/" + post.id}>
            <h2>{post.title}</h2>
            <p>By {post.username}</p>
            <p>{preview}</p>
            {post.tags.length > 0 && (
                <p>
                    {post.tags.map((tag, index) => (
                        <span key={index}>#{tag} </span>
                    ))}
                </p>
            )}
            <p>{post.likes} likes · {post.dislikes} dislikes</p>
        </Link>
    );
}