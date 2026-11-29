import { ObjectId } from 'mongodb';
import clientPromise from './mongodb';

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