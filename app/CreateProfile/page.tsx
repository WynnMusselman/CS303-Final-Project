import NewProfileForm from "@/app/components/NewProfileForm";
import {auth} from "@/auth";
import {redirect} from "next/navigation";

export default async function CreatePostsPage() {
    const session = await auth();

    // Checking if the user is signed in; if not, redirect to log in page
    if (!session?.user?.id) {
        redirect("/Login");
    }

    return (

        <>
            <title>Create Profile | Game Finder</title>

            <NewProfileForm />
        </>
    );
}