//file created by wynn
//I also referenced createNewPost.ts created by Jess since they are similar

"use server"


import getCollection, {POSTS_COLLECTION, PROFILES_COLLECTION} from "@/db";
import {PostProps} from "@/app/types/PostProps";
import {removeLeadingHash, trimText} from "@/lib/postText";
import {auth} from "@/auth";

export default async function createNewProfile(user_username: string, user_picture: string, user_bio: string) {

    //github login info
    const session = await auth();
    if (!session?.user?.id) {
        return {error: "You must be logged in to create a profile."};
    }
    const githubId = session.user.id;

    const cleanUsername = trimText(user_username);
    const cleanPicture = trimText(user_picture);


    const profiles = await getCollection(PROFILES_COLLECTION);

    // if there is already a user with that username
    const user_exists = await profiles.findOne({username: cleanUsername});
    if(user_exists) {
        return {error: "Please enter a valid username."}
    }

    const result = await profiles.insertOne({
        githubId: githubId,
        username: cleanUsername,
        picture: cleanPicture,
        bio: user_bio,
        posts: [],
        liked_tags: [],
    });

    if (!result.acknowledged) {
        throw new Error("MongoDB did not acknowledge the insert");
    }

    return {
        _id: result.insertedId.toHexString()
    };
}