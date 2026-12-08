// File added by Jess

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getPostAuthorUsername } from "@/lib/posts";
import NewPostForm from "@/app/components/NewPostForm";
import { StyledCreatePostScreen } from "@/app/components/styles/PostScreens";

// Display the new post form inside the create post page layout.
export default async function CreatePostsPage() {
    const session = await auth();
    const userId = session?.user?.id;

    // Ask guests to sign in and new accounts to choose a profile username.
    if (!userId) {
        redirect("/Login");
    }

    const username = await getPostAuthorUsername(userId);
    if (!username) {
        redirect("/CreateProfile");
    }

    return (
        <>
            <title>Create Profile | WeGame</title>

            <StyledCreatePostScreen>
                <NewPostForm />
            </StyledCreatePostScreen>
        </>
    );
}