import Link from "next/link";
import {cn} from "@/lib/utils";
import Image, {StaticImageData} from "next/image";

interface MainChatareaSelectedContactProps {
  name: string;
  img: StaticImageData;
}

export const MainChatareaSelectedContact = ({
  name,
  img,
}: MainChatareaSelectedContactProps) => {
  return (
    <>
      <div className="relative mt-4 pb-3">
        <span
          className="relative z-10 pr-1 text-xs font-medium text-neutral-400"
        >
          Engagement
        </span>
      </div>
      <div>
        <ul className="list-none">
          <li>
            <Link
              href="#"
              className={cn(
                "flex items-center no-underline rounded-lg mr-6 py-2 px-2",
              )}
            >
              <Image
                className="w-8 h-8 rounded-full object-cover object-center shrink-0 mr-3"
                src={ img }
                width={ 200 }
                height={ 200 }
                alt=""
              />
              <span className="grid mr-3 w-full">
                <span className="block text-sm font-medium">
                  { name }
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}
