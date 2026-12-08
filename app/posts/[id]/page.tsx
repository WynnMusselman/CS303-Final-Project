// File added by Jess

import { auth } from "@/auth";
import PostDetails from "@/app/components/PostDetails";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function PostPage() {
    // Read the viewer's saved vote and enable the buttons for signed-in accounts.
    const session = await auth();
    const viewerId = session?.user?.id;
    const posts = await getAllPosts(viewerId);

    return (
        <>
            <title>Post | WeGame</title>
            <PostDetails posts={posts} canVote={!!viewerId}/>
        </>
    )
}
}