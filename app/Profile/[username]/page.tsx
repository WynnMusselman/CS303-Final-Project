//file created by wynn

//a dynamic user profile
import ProfilePreview from "@/app/components/ProfilePreview";
import {getUser} from "@/lib/users";
import {auth} from "@/auth";
import {getAllPosts} from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function userProfile(){

    const session = await auth();
    const username = session?.user?.name;

    if(!username) {
            console.log("No user found");
            return null;
        }

    const user = await getUser(username);

    if(!user) {
        console.log("No user found");
        return null;
    }



    // const { username } = await params;
    // const user = await getUser(username);
    //
    // //if no profile with that username exists
    // if(!user) {
    //     console.log("No user found");
    //     return null;
    // }


    return (
        <>
            <title>My Profile | Game Finder</title>

            {/* return the full profile */}
            <ProfilePreview user = {user} />
        </>
    )
}