// Card styling and preview logic by Jess.

import Link from "next/link";
import styled from "styled-components";
import type { PostProps } from "@/app/types/PostProps";
import { copyText, lowercaseText, removeLeadingHash, trimText } from "@/lib/postText";

const StyledCard = styled(Link)`
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: 100%;
    min-height: 292px;
    padding: 24px;
    background-color: #d9d9d9;
    color: inherit;
    font-family: Arial, sans-serif;
    text-decoration: none;
    overflow-wrap: anywhere;

    &:hover {
        background-color: #ccc;
    }

    &:hover h2 {
        text-decoration: underline;
    }
`;

const StyledTitle = styled.h2`
    margin: 0;
    font-family: "Mouse Memoirs", "Arial Narrow", sans-serif;
    font-size: 36px;
    font-weight: normal;
    line-height: 1.05;
`;

const StyledAuthor = styled.p`
    margin: 3px 0 0;
    color: #444;
    font-size: 15px;
`;

const StyledExcerpt = styled.p`
    box-sizing: border-box;
    min-height: 92px;
    margin: 0;
    padding: 12px 14px;
    background-color: white;
    font-size: 15px;
    line-height: 1.5;
`;

const StyledTags = styled.p`
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 0;
    font-family: "Mouse Memoirs", "Arial Narrow", sans-serif;
    font-size: 22px;
`;

const StyledMatchingTag = styled.span`
    text-decoration: underline;
`;

const StyledCounts = styled.p`
    margin: auto 0 0;
    padding-top: 10px;
    border-top: 2px solid #e7faff;
    color: #444;
    font-size: 14px;
`;

// Shorten large reaction counts to K, M, or B with up to one decimal place.
function formatCount(count: number): string {
    if (count >= 1000000000) {
        const shortened = (count - (count % 100000000)) / 1000000000;
        return shortened + "B";
    }
    if (count >= 1000000) {
        const shortened = (count - (count % 100000)) / 1000000;
        return shortened + "M";
    }
    if (count >= 1000) {
        const shortened = (count - (count % 100)) / 1000;
        return shortened + "K";
    }
    return `${count}`;
}

export default function PostPreview({
                                        post,
                                        selectedTag,
                                    }: {
    post: PostProps;
    selectedTag?: string;
}) {
    // Use the first 140 characters and add an ellipsis when the post is longer.
    const preview = post.content.length > 140
        ? copyText(post.content, 0, 140) + "…"
        : post.content;

    return (
        <StyledCard href={"/posts/" + post.id}>
            <div>
                <StyledTitle>{post.title}</StyledTitle>
                <StyledAuthor>By {post.username}</StyledAuthor>
            </div>

            <StyledExcerpt>{preview}</StyledExcerpt>

            {post.tags.length > 0 && (
                <StyledTags>
                    {post.tags.map((tag, index) => {
                        const name = removeLeadingHash(lowercaseText(trimText(tag)));

                        if (name === selectedTag) {
                            return <StyledMatchingTag key={index}>#{name}</StyledMatchingTag>;
                        }

                        return <span key={index}>#{name}</span>;
                    })}
                </StyledTags>
            )}

            <StyledCounts>
                {formatCount(post.likes)} likes · {formatCount(post.dislikes)} dislikes
            </StyledCounts>
        </StyledCard>
    );
}