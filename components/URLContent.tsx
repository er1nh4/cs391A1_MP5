"use client";
import {useEffect, useState} from "react";
import insertURL from "@/utils/insertURL";

export default function URLContent() {
    const [domain, setDomain] = useState("http://localhost:3000");
    const [longURL, setLongURL] = useState("");
    const [alias, setAlias] = useState("");
    const [shortURL, setShortURL] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    async function shortenURL() {
        try {
            const response = await insertURL({alias: alias, url:longURL});
            if (response != "") {
                setErrorMessage(response);
                console.log("Error encountered while shortening URL...")
            } else {
                setShortURL(`${domain}/${alias}`);
                setErrorMessage("");
            }
        } catch (error) {
            setErrorMessage("Please try again!");
            setShortURL("");
            console.log(error);}
        }

   useEffect(() => {
       setDomain(window.location.origin);
   }, [])

    return(
        <div className="bg-blue-100 w-full p-6 rounded-2xl border-2 my-5">
            <h1 className="m-3 text-stone-500 text-xl font-light tracking-tight">
                Enter an original url to get link that is shorter, customized, and sharable!
            </h1>
            <form className="space-y-10"
            onSubmit={async(event) => {
                event.preventDefault();
                await shortenURL();
            }}>
                <div>
                    <label className="text-stone-600 text-3xl font-semibold"> URL: </label>
                    <div className="flex items-center gap-1.5">
                        <input placeholder=" https://super-long-url.com/super/long/url"
                           className="w-full hover:bg-blue-50 border-stone-500 border-1 rounded-md
                                    text-stone-500 py-2 px-2 m-1"
                           required={true} value={longURL}
                           onChange={(event) =>
                               setLongURL(event.target.value)}>
                        </input>
                        </div>
                    </div>
                <div>
                    <label className="text-stone-600 text-2xl font-semibold">
                        Enter Custom Alias:</label>
                    <div className="flex items-center gap-1.5 p-4">
                        <h1 className="text-stone-500 whitespace-nowrap "> {domain}/</h1>
                        <input placeholder=" custom-alias"
                           className="w-1/2 hover:bg-blue-50 border-stone-500 border-1 rounded-md
                                    text-stone-500 py-2 px-2 my-1"
                           required={true} value={alias}
                           onChange={(event) =>
                               setAlias(event.target.value)}
                            >
                        </input>
                    </div>
                </div>
                <button className="w-3/4 bg-cyan-600 hover:bg-cyan-500
                            text-white font-bold py-2 my-2 rounded-md"
                        type="submit"> Shorten! </button>
            </form>
            {shortURL && (
                <div className="mt-6 p-4 rounded-lg">
                    <div className="flex flex-col gap-2">
                        <div className="text-stone-600 text-2xl font-semibold m-2">
                            Your shortened URL:
                        </div>
                        <div className="flex items-center gap-2 m-5">
                            <a href={`${domain}/${alias}`} target="_blank" rel="noopener noreferrer"
                                className="text-stone-500 text-xl font-light hover:underline break-all">
                                {shortURL}
                            </a>
                            <button
                                onClick={() => window.navigator.clipboard.writeText(shortURL)}
                                className="text-stone-500 hover:underline ml-auto px-3
                                py-2"> Copy
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {errorMessage && (
                <div className="mt-6 p-4 rounded-lg">
                    <div className="flex flex-col gap-2">
                        <div className="text-stone-600 text-2xl font-semibold m-2">
                            {errorMessage}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}