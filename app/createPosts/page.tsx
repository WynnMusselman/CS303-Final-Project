// File added by Jess

import NewPostForm from "@/app/components/NewPostForm";
import { StyledCreatePostScreen } from "@/app/components/styles/PostScreens";

// Display the new post form inside the create post page layout.
export default function CreatePostsPage() {
    return (
        <StyledCreatePostScreen>
            <NewPostForm />
        </StyledCreatePostScreen>
    );
}