//I referenced the mongodb and auth.js connector to implement auth.ts --> https://authjs.dev/getting-started/adapters/mongodb#setup

import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { MongoDBAdapter } from "@auth/mongodb-adapter";

//Since client is a named exported in db.ts, client must be in curly braces
//I learned this from https://dev.to/mahmud-r-farhan/importexport-default-vs-named-and-why-some-use-braces-37jd
import { client } from "./db"

export const {handlers, auth, signIn}=NextAuth(
    {
        adapter:MongoDBAdapter(client),
        providers: [GitHub],
    }
)