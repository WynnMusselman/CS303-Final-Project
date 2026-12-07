import NewPostForm from "@/app/components/NewPostForm";
import { StyledCreatePostScreen } from "@/app/components/styles/PostScreens";

export default function CreatePostsPage() {
    return (
        <StyledCreatePostScreen>
            <NewPostForm />
        </StyledCreatePostScreen>
    );
}