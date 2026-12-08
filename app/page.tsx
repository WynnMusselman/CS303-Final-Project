// Home page post feed implemented by Jess.

import Link from "next/link";
import AllPostsFeed from "@/app/components/AllPostsFeed";
import { StyledHomeScreen } from "@/app/components/styles/PostScreens";
import { getAllPosts } from "@/lib/posts";

// Load the current posts from MongoDB on each request.
export const dynamic = "force-dynamic";

export default async function Home() {
    const posts = await getAllPosts();

    return (
        <StyledHomeScreen>
            <header className="feedHeader">
                <h1>Game Finder</h1>
            </header>
            <AllPostsFeed posts={posts} />
        </StyledHomeScreen>
    );
}