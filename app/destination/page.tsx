'use client'
import { useRouter } from "next/navigation";
import React from "react";

function page() {
  const destinations = ["Paris","London","Dubai"];
  const router = useRouter();
  return (
    <div className="text-white flex justify-center items-center h-screen text-2xl flex-col">
      <div>Choose Your Destination!🐼</div>
      <div className="flex space-x-4 border p-6 border-orange-500 my-4">
        {destinations.map((d,index)=>(
        <div key={index} className="cursor-pointer hover:opacity-50 hover:scale-105 transition-all w-50 h-30 bg-white text-black border flex justify-center items-center rounded-2xl font-bold" onClick={()=>router.push(`/destination/${d}`)}>{d}</div>
        ))}
      </div>
    </div>
  );
}

export default page;
