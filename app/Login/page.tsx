import getCollection, { PROFILES_COLLECTION } from "@/db";

export default function login(){
    return(
        <>
            <form>
                <label htmlFor = "username">Username</label>
                <input name = "username" type = "text"></input>
            </form>
        </>
    )
}