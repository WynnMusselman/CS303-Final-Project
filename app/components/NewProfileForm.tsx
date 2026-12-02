// "use client"

import {useState} from "react";
import {PostProps} from "@/app/types/PostProps";

export default function NewPostForm({ append, }: { append: (post: PostProps) => void; }) {
    const [username, setUsername] = useState("");
    // const [password, setPassword] = useState("");

    return (
        <form>
            {/*input username*/}
            <label htmlFor="username">Username:</label>
            <input type="text" name="username"/>

            <button type="submit" value="Submit"/>
        </form>
    );
}
