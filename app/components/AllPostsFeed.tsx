"use client";

import { useState } from "react";
import type { PostProps } from "@/app/types/PostProps";
import PostPreview from "@/app/components/PostPreview";
import styles from "@/app/posts.module.css";
import { lowercaseText, removeLeadingHash, trimText } from "@/lib/postText";

export default function AllPostsFeed({ posts }: { posts: PostProps[] }) {
    const [search, setSearch] = useState("");
    const [selectedTag, setSelectedTag] = useState("");
    const tags = ["nintendo", "steam"];
    const visiblePosts: PostProps[] = [];
    const term = removeLeadingHash(lowercaseText(trimText(search)));

    for (const post of posts) {
        let matchesTag = selectedTag === "";
        let searchText = lowercaseText(post.title + " " + post.content);

        for (const tag of post.tags) {
            const name = lowercaseText(tag);
            searchText += " " + name;
            if (name === selectedTag) {
                matchesTag = true;
            }
            if (tags.findIndex((knownTag) => knownTag === name) === -1) {
                tags.push(name);
            }
        }
        if (matchesTag && searchText.includes(term)) {
            visiblePosts.push(post);
        }
    }

    return (
        <>
            <div className={styles.searchRow}>
                <label htmlFor="post-search">Find Games</label>
                <div className={styles.searchBox}>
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