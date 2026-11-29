import Link from "next/link";
import AllPostsFeed from "@/app/components/AllPostsFeed";
import { getAllPosts } from "@/lib/posts";
import styles from "@/app/posts.module.css";
export const dynamic = "force-dynamic";

export default async function Home() {
    const posts = await getAllPosts();

    return (
        <main className={styles.screen}>
            <header className={styles.feedHeader}>
                <h1>Game Finder</h1>
                <Link className={styles.button + " " + styles.createLink} href="/createPosts">
                    Create Post
                </Link>
            </header>
            <AllPostsFeed posts={posts} />
        </main>
    );
}