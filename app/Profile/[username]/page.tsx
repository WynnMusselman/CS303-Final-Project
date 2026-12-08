//file created by wynn

//a dynamic user profile
import ProfilePreview from "@/app/components/ProfilePreview";
import {getUser} from "@/lib/users";
import {auth} from "@/auth";
import {getAllPosts} from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function userProfile({ params }: { params: Promise<{ username: string }> }){


    const { username } = await params;
    const user = await getUser(username);

    //if no profile with that username exists
    if(!user) {
        console.log("No user found");
        return null;
    }

    const posts = (await getAllPosts()).filter(
        (post) => post.username === user.username
    );


    return (
        <>
            <title>My Profile | WeGame</title>

            {/* return the full profile */}
            <ProfilePreview user ={{...user, posts}} />
        </>
    )
}