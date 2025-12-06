"use server";
import getCollection, {URL_COLLECTION} from "@/db";
import {ShortenedURLObject} from "@/utils/types";
import getURL from "@/utils/getURL";

export default async function insertURL(request: ShortenedURLObject): Promise<string> {
    console.log("Checking database...");

    if (!request.url || !request.alias) {
        throw new Error("Must provide a URL or [alias]");
    } else if (
        request.url.startsWith("http://localhost:3000")
        || request.url.startsWith("https://echo04-mp5-vercel.app")) {
        throw new Error("INVALID URL: Must provide a URL not directing to this page.");
    } else if (request.alias != encodeURIComponent(request.alias)) {
        throw new Error("Must specify an encoded [alias]");
    }

    // Checking to see if [alias] is taken
    const existingAlias = await getURL(request.alias);
    if (existingAlias) {
        console.log("INVALID ALIAS: Alias already exists");
        return "Alias already exists! Please provide a different alias.";
    }

    // Checking input URL for validity
    try {
        const url = await fetch(request.url);
        console.log("Checking URL...")
        if (url.status < 200 || url.status >= 500) {
            console.log("INVALID URL: " + url.status);
            return "Invalid URL! Please provide a valid URL.";
        }
    } catch {
        console.log("FAILURE: URL is invalid, please try again...");
        return "Invalid URL! Please provide a valid URL.";
    }

    // Insert to db
    console.log("Inserting URL and alias to database...");
    const reviewCollection = await getCollection(URL_COLLECTION);
    const res =
        await reviewCollection.insertOne(request);

    if (!res.acknowledged) {
        console.log("FAILURE: Inserting to database...");
        throw new Error("Failed to add to database...");
    }
    console.log("Successfully added url!");

    return ("");
}