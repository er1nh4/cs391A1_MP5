import getUrl from "@/utils/getURL";
import {redirect} from "next/navigation";

export default async function RedirectPage({params}: {params: Promise<{alias: string}>;}) {
    const {alias} = await params;
    const URL = await getUrl(alias);

    if (URL) {
        console.log("Redirecting to " + URL);
        redirect(URL);
    }

    console.log("URL not found. Redirecting back to home... ");
    redirect("/");
}