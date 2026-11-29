"use client";

import { useState } from "react";
import type { PostProps } from "@/app/types/PostProps";
import PostPreview from "@/app/components/PostPreview";
import styles from "@/app/posts.module.css";

export default function AllPostsFeed({ posts }: { posts: PostProps[] }) {
    const [search, setSearch] = useState("");
    const [selectedTag, setSelectedTag] = useState("");

    const tags = ["nintendo", "steam"];
    for (const post of posts) {
        for (const tag of post.tags) {
            const name = tag.toLowerCase();
            if (!tags.includes(name)) {
                tags.push(name);
            }
        }
    }

    const query = search.trim().toLowerCase();
    const term = query.startsWith("#") ? query.slice(1) : query;

    const visiblePosts = posts.filter((post) => {
        const postTags = post.tags.map((tag) => tag.toLowerCase());
        const text = [post.title, post.content, ...postTags].join(" ").toLowerCase();
        const matchesTag = selectedTag === "" || postTags.includes(selectedTag);
        return matchesTag && text.includes(term);
    });

    return (
        <>
            <div className={styles.searchRow}>
                <label htmlFor="post-search">Find Games</label>
                <div className={styles.searchBox}>
                    <span aria-hidden="true">🔍︎</span>
                    <input
                        id="post-search"
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search posts"
                    />
                </div>
            </div>

            <div className={styles.tagBar}>
                {tags.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        aria-pressed={selectedTag === tag}
                        onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                    >
                        #{tag}
                    </button>
                ))}
            </div>

            {visiblePosts.length === 0 ? (
                <p>{posts.length === 0 ? "No posts yet." : "No posts match your search."}</p>
            ) : (
                <ul className={styles.postGrid}>
                    {visiblePosts.map((post) => (
                        <li key={post.id}><PostPreview post={post} /></li>
                    ))}
                </ul>
            )}
        </>
    );
}