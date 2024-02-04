"use client";

import Image from "next/image";

export const MenuProfile = () => {
  return (
    <li className="w-full h-full md:w-auto md:h-auto mt-0 md:mt-auto relative flex items-center">
      <div className="bg-transparent border-none outline-transparent my-0 mx-auto block cursor-pointer md:w-10 md:h-10 w-8 h-8">
        <Image
          src="/sample-profile.png"
          alt="Profile"
          width={ 40 }
          height={ 40 }
          className="object-cover w-full h-full rounded-md md:rounded-xl"
        />
      </div>
    </li>
  )
}
