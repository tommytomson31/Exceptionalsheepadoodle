import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Past Litters | Exceptional Sheepadoodles",
  description: "Browse photos from our previous Sheepadoodle litters.",
};

const pastLitterPhotos = [
  "/past-litters/photo_6165583819117891488_y.jpg",
  "/past-litters/photo_6165583819117891489_y.jpg",
  "/past-litters/photo_6165583819117891490_y.jpg",
  "/past-litters/photo_6165583819117891491_y.jpg",
  "/past-litters/photo_6165583819117891492_y.jpg",
  "/past-litters/photo_6165583819117891494_y.jpg",
  "/past-litters/photo_6165583819117891495_y.jpg",
  "/past-litters/photo_6165583819117891498_y.jpg",
  "/past-litters/photo_6165583819117891499_y.jpg",
  "/past-litters/photo_6165583819117891500_y.jpg",
  "/past-litters/photo_6165583819117891501_y.jpg",
  "/past-litters/photo_6165583819117891502_y_2.jpg",
  "/past-litters/photo_6165583819117891503_y_1.jpg",
  "/past-litters/photo_6165583819117891503_y_2.jpg",
  "/past-litters/photo_6165583819117891504_y_2.jpg",
  "/past-litters/photo_6165583819117891504_y.jpg",
];

export default function PastLittersPage() {
  return (
    <main className="pt-32 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Past <span className="text-gradient">Litters</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Take a look at some of the beautiful Sheepadoodle puppies we have raised and placed with loving families.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pastLitterPhotos.map((photo, i) => (
            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden shadow-md group">
              <Image
                src={photo}
                alt={`Past litter puppy ${i + 1}`}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 23vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={i < 4}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
