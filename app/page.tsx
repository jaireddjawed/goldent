import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center p-8 text-center">
      <div>
        <h1 className="text-3xl font-semibold">{site.name}</h1>
        <p className="mt-2 text-neutral-600">
          Base compartida. Cada diseño vive en su propia rama <code>template/*</code>.
        </p>
      </div>
    </main>
  );
}
