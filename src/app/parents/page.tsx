import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Parent Dogs | Exceptional Sheepadoodles",
  description: "Meet the parent dogs behind our exceptional Sheepadoodle puppies.",
};

const parentPhotos = [
  "/parents/photo_6165583819117891480_y.jpg",
  "/parents/photo_6165583819117891481_y.jpg",
];

export default function ParentsPage() {
  return (
    <main className="pt-32 pb-20 min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Our <span className="text-gradient">Parent Dogs</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Our Sheepadoodle puppies inherit their loving temperament, intelligence, and beautiful coats from these wonderful parents.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {parentPhotos.map((photo, i) => (
            <div key={i} className="rounded-3xl overflow-hidden shadow-xl bg-white border border-warm-gray/30">
              <div className="relative aspect-square">
                <Image
                  src={photo}
                  alt={`Parent dog ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 90vw, 45vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
              <div className="p-6 text-center">
                <p className="text-foreground/60 text-sm">Parent Dog</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
