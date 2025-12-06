"use server";
import getCollection, {URL_COLLECTION} from "@/db";

export default async function getURL(alias: string): Promise<string | null> {
    console.log("Fetching database...");
    if (!alias) {
        console.log("Alias not found...");
        return null;
    }

    // Find URL in db
    console.log("Checking database for alias...");
    const reviewCollection = await getCollection(URL_COLLECTION);
    const res =
        await reviewCollection.findOne({alias});

    if (!res) {
        console.log("No collection found...");
        return null;
    }

    console.log("Successfully found URL: " + res.url + " for alias " + alias);

    return (res.url);
}