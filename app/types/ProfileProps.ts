//created by wynn

import {PostProps} from "@/app/types/PostProps";

export type ProfileProps = {
    githubId?: string;
    username: string;
    // password: string; it's unsafe to have the password here
    picture: string; //url of profile picture
    bio: string;
    posts: PostProps[];
    liked_tags: string[];
};