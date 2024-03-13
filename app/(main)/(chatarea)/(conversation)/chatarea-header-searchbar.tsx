import {FiBell, FiCommand, FiSearch} from "react-icons/fi";

export const MainChatareaHeaderSearchbar = () => {
  return (
    <div
      className="flex items-center"
    >
      <div
        className="relative flex items-center bg-neutral-200/60 rounded-lg px-4 py-2.5"
      >
        <FiSearch
          size={ 20 }
          className="text-neutral-800"
        />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent w-full ml-2 mr-10 outline-none text-sm placeholder-neutral-400"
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
        <span
          className="absolute -top-1.5 -right-1.5 bg-red-500 rounded-full w-2 h-2 inline-block"
        >{ /* Notification Red Ball */ }</span>
      </div>
    </div>
  )
}
