import URLContent from "@/components/URLContent";

export default function Home() {
    return (
          <main className="flex flex-col items-center justify-center p-6 md:bg-blue-50">
              <div className="w-full h-screen max-w-3/4">
                  <div className="text-center m-5">
                      <h1 className="text-stone-600 text-4xl font-bold tracking-tight">
                          Custom URL Shortener
                      </h1>
                      <p className="text-stone-500">
                          Shorten a long URL with a custom alias!
                      </p>
                      <URLContent />
                  </div>
              </div>
          </main>
    );
}