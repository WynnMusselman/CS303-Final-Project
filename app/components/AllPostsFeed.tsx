// Feed search, tag filtering, and card layout implemented by Jess.

"use client";

import { useState } from "react";
import type { PostProps } from "@/app/types/PostProps";
import PostPreview from "@/app/components/PostPreview";
import { lowercaseText, removeLeadingHash, trimText } from "@/lib/postText";
import styled from "styled-components";

const StyledPostGrid = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    margin: 3rem 0 0;
    padding: 0;
    list-style: none;
`;

// Show three cards per row, two at 1000px or below, and one at 500px or below.
const StyledPostItem = styled.li`
    display: flex;
    min-width: 0;
    width: calc((100% - 64px) / 3);

    @media screen and (max-width: 1000px) {
        width: calc((100% - 32px) / 2);
    }

    @media screen and (max-width: 500px) {
        width: 100%;
    }
`;

export default function AllPostsFeed({ posts }: { posts: PostProps[] }) {
    const [search, setSearch] = useState("");
    const [selectedTag, setSelectedTag] = useState("");
    const tagCounts: { name: string; count: number }[] = [];
    const visiblePosts: PostProps[] = [];
    const term = removeLeadingHash(lowercaseText(trimText(search)));

    // Search titles, content, and tags. Count each tag once per post.
    for (const post of posts) {
        let matchesTag = selectedTag === "";
        let searchText = lowercaseText(post.title + " " + post.content);
        const countedTags: string[] = [];

        for (const tag of post.tags) {
            const name = removeLeadingHash(lowercaseText(trimText(tag)));
            searchText += " " + name;

            if (name === selectedTag) {
                matchesTag = true;
            }

            if (name !== "" && countedTags.findIndex((counted) => counted === name) === -1) {
                countedTags.push(name);

                const index = tagCounts.findIndex((item) => item.name === name);
                if (index === -1) {
                    tagCounts.push({ name, count: 1 });
                } else {
                    tagCounts[index].count += 1;
                }
            }
        }

        if (matchesTag && searchText.includes(term)) {
            visiblePosts.push(post);
        }
    }

    const mostUsedTags: string[] = [];
    const maxTags = 5;

    // Pick up to five tags in order of how many posts use them.
    for (let rank = 0; rank < maxTags && rank < tagCounts.length; rank = rank + 1) {
        let topTag = tagCounts[0];

        for (const item of tagCounts) {
            if (item.count > topTag.count) {
                topTag = item;
            }
        }

        mostUsedTags.push(topTag.name);
        topTag.count = 0;
    }

    return (
        <>
            <div className="searchRow">
                <label htmlFor="post-search">Find Games</label>
                <div className="searchBox">
                    <input
                        id="post-search"
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search posts"
                    />
                </div>
            </div>

            <div className="tagBar">
                <span className="tagBarLabel">
                    Most used tags:{mostUsedTags.length === 0 ? " None yet." : ""}
                </span>
                {mostUsedTags.map((tag) => (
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
                <StyledPostGrid>
                    {visiblePosts.map((post) => (
                        <StyledPostItem key={post.id}>
                            <PostPreview post={post} selectedTag={selectedTag} />
                        </StyledPostItem>
                    ))}
                </StyledPostGrid>
            )}
        </>
    );
}