"use client";

import { useState } from "react";
import Link from "next/link";
import createNewPost from "@/lib/createNewPost";
import styles from "@/app/posts.module.css";

export default function NewPostForm() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tag, setTag] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [savedId, setSavedId] = useState("");

    function submitPost() {
        if (isSubmitting) return;

        setMessage("");
        setSavedId("");
        setIsSubmitting(true);

        createNewPost(title, content, tag)
            .then((result) => {
                if (result.error !== undefined) {
                    setMessage(result.error);
                    return;
                }

                setSavedId(result.id);
                setTitle("");
                setContent("");
                setTag("");
            })
            .catch(() => setMessage("Could not save your post. Try again."))
            .finally(() => setIsSubmitting(false));
    }

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                submitPost();
            }}
            aria-label="Create post"
        >
            <div className={styles.formPanel}>
                <input
                    className={styles.field + " " + styles.titleField}
                    aria-label="Title"
                    placeholder="Title:"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />
                <textarea
                    className={styles.field + " " + styles.contentField}
                    aria-label="Content"
                    placeholder="Enter Content:"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    required
                />
                <input
                    className={styles.field}
                    aria-label="Tag"
                    aria-describedby="post-tag-hint"
                    placeholder="Tag your post: e.g. #nintendo"
                    value={tag}
                    onChange={(event) => setTag(event.target.value)}
                />
                <p id="post-tag-hint">*Use lowercases, numbers, -, _, and no spaces.</p>
                {message && <p role="alert">{message}</p>}
                {savedId && (
                    <p role="status">
                        Post published. <Link href={"/posts/" + savedId}>View Post</Link>
                    </p>
                )}
            </div>

            <div className={styles.formActions}>
                <button
                    type="submit"
                    className={styles.button + " " + styles.submitButton}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Posting…" : "Make Post"}
                </button>
                <Link className={styles.button + " " + styles.profileLink} href="/Profile">
                    Profile
                </Link>
            </div>
        </form>
    );
}