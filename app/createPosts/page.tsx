// File added by Jess

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import NewPostForm from "@/app/components/NewPostForm";
import { StyledCreatePostScreen } from "@/app/components/styles/PostScreens";

// Display the new post form inside the create post page layout.
export default async function CreatePostsPage() {
    const session = await auth();

    // Checking if the user is signed in; if not, redirect to log in page
    if (!session?.user?.id) {
        redirect("/Login");
    }

    return (
        <StyledCreatePostScreen>
            <NewPostForm />
        </StyledCreatePostScreen>
    );
}