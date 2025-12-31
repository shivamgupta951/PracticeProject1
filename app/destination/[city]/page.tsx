"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React from "react";

export default function Page() {
  const params = useParams<{ city: string }>();
  const city = params.city;
  const router = useRouter();
  return (
    <div className="text-white h-screen relative flex justify-around items-center">
      {city === "Paris" && (
        <>
          <div
            className="absolute cursor-pointer top-22 border-2 right-40 bg-yellow-800 px-4 p-2 rounded-2xl"
            onClick={() => router.push("/destination")}
          >
            ⬅ back!
          </div>
          <div>
            <Image
              src="/paris.jpg"
              alt="Yemmy Travel Logo"
              width={400}
              height={300}
              priority
              className="rounded-xl"
            />
          </div>
          <div className="w-[40%] border flex justify-center items-center flex-col gap-4 p-6 rounded-2xl bg-linear-to-br from-black to-green-950 hover:from-green-950 hover:to-black hover:bg-linear-to-bl">
            <div className="text-4xl flex justify-center items-center font-bold tracking-wider text-orange-500">
              🗼Paris
            </div>
            <div className="flex text-xl justify-between items-center text-center">
              Description: Paris, the capital of France, is known as the City of
              Love. It is famous for its art, fashion, romantic streets, and
              historic monuments. Paris offers a perfect blend of culture,
              elegance, and history.
            </div>
            <div>
              <div className="flex justify-center items-center text-yellow-400 my-4">
                ~ Special Tourist Places ~
              </div>
              <ol className="space-y-2">
                <li>💠🗼 Eiffel Tower – Iconic symbol of Paris</li>
                <li>💠🖼️ Louvre Museum – World’s largest art museum</li>
                <li>
                  💠⛪ Notre-Dame Cathedral – Gothic architectural masterpiece
                </li>
                <li>💠🌸 Montmartre – Artistic hilltop neighborhood</li>
                <li>💠🌊 Seine River Cruise – Scenic city views</li>
              </ol>
            </div>
          </div>
        </>
      )}
      {city === "London" && (
        <>
          {/* Back Button */}
          <div
            className="absolute cursor-pointer top-22 right-40 border-2 bg-yellow-800 px-4 py-2 rounded-2xl"
            onClick={() => router.push("/destination")}
          >
            ⬅ back!
          </div>

          {/* Image */}
          <div>
            <Image
              src="/london.jpg"
              alt="London"
              width={400}
              height={300}
              priority
              className="rounded-xl"
            />
          </div>

          {/* Content */}
          <div className="w-[40%] border flex justify-center items-center flex-col gap-4 p-6 rounded-2xl bg-linear-to-br from-black to-blue-950 hover:from-blue-950 hover:to-black">
            <div className="text-4xl font-bold tracking-wider text-orange-500">
              🎡 London
            </div>

            <div className="text-xl text-center">
              <span className="font-semibold">Description:</span> London, the
              capital of the United Kingdom, is a global city known for its
              royal heritage, historic landmarks, and modern culture.
            </div>

            <div>
              <div className="text-yellow-400 my-4 text-center">
                ~ Special Tourist Places ~
              </div>
              <ol className="space-y-2">
                <li>💠⏰ Big Ben – Famous clock tower</li>
                <li>💠👑 Buckingham Palace – Royal residence</li>
                <li>💠🎡 London Eye – Giant observation wheel</li>
                <li>💠🏰 Tower of London – Historic castle</li>
                <li>💠🌉 Tower Bridge – Iconic bridge</li>
              </ol>
            </div>
          </div>
        </>
      )}
      {city === "Dubai" && (
        <>
          {/* Back Button */}
          <div
            className="absolute cursor-pointer top-22 right-40 border-2 bg-yellow-800 px-4 py-2 rounded-2xl"
            onClick={() => router.push("/destination")}
          >
            ⬅ back!
          </div>

          {/* Image */}
          <div>
            <Image
              src="/dubai.webp"
              alt="Dubai"
              width={400}
              height={300}
              priority
              className="rounded-xl"
            />
          </div>

          {/* Content */}
          <div className="w-[40%] border flex justify-center items-center flex-col gap-4 p-6 rounded-2xl bg-linear-to-br from-black to-yellow-950 hover:from-yellow-950 hover:to-black">
            <div className="text-4xl font-bold tracking-wider text-orange-500">
              🏙️ Dubai
            </div>

            <div className="text-xl text-center">
              <span className="font-semibold">Description:</span> Dubai is a
              modern city in the UAE known for luxury, futuristic architecture,
              desert adventures, and world-class shopping.
            </div>

            <div>
              <div className="text-yellow-400 my-4 text-center">
                ~ Special Tourist Places ~
              </div>
              <ol className="space-y-2">
                <li>💠🏗️ Burj Khalifa – Tallest building in the world</li>
                <li>💠🛍️ Dubai Mall – One of the largest malls</li>
                <li>💠🏜️ Desert Safari – Dune bashing & camel rides</li>
                <li>💠🏝️ Palm Jumeirah – Man-made island</li>
                <li>💠🕌 Jumeirah Mosque – Cultural landmark</li>
              </ol>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
