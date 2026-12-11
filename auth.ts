//Created by Kelly
//I referenced the OAuth with GitHub documentation to implement auth.ts --> https://authjs.dev/guides/configuring-github

import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { MongoDBAdapter } from "@auth/mongodb-adapter";

//Since client is a named export in db.ts, client must be in curly braces
//I learned this from https://dev.to/mahmud-r-farhan/importexport-default-vs-named-and-why-some-use-braces-37jd
import { client } from "./db"

//mongodb adapter with Auth.js requires client to be passed in
export const {handlers, auth, signIn}=NextAuth(
    {
        adapter:MongoDBAdapter(client),
        providers: [GitHub],

        callbacks: {
            session({ session, user }) {
                session.user.id = user.id;
                return session;
            }

        }
    }
)