import {FiBell, FiCommand, FiSearch} from "react-icons/fi";
import {CircleIndicator} from "@/app/_components/indicators/circle-indicator";
import {CircleIndicatorStatus} from "@/app/_components/indicators/enums/circle-indicator-status";

export const MainChatareaSearchbar = () => {
  return (
    <div
      className="flex items-center"
    >
      <div
        className="relative flex items-center bg-neutral-200/40 rounded-lg px-4 py-2.5"
      >
        <FiSearch
          size={ 20 }
          className="text-neutral-800"
        />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent w-full ml-2 mr-10 outline-none text-xs lg:text-sm placeholder-neutral-400"
        />
        <div
          className="flex items-center justify-center absolute right-4 text-neutral-400 text-sm"
        >
          <FiCommand /> &nbsp; /
        </div>
      </div>
      <div
        className="relative ml-4 cursor-pointer"
      >
        <FiBell
          size={ 18 }
        />
        <div
          className="absolute -top-1.5 -right-1.5"
        >
          <CircleIndicator
            switchedOn={ true }
            status={ CircleIndicatorStatus.ALERT }
          />
        </div>
      </div>
    </div>
  )
}
