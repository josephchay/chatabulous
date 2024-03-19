import { FiEdit2 } from "react-icons/fi";

export const MainChatareaNewButton = () => {
  return (
    <div
      className="flex font-medium cursor-pointer"
    >
      <div
        className="px-4 h-11 flex items-center justify-center rounded-xl bg-neutral-800 text-neutral-50"
      >
        <FiEdit2
          size={ 18 }
        />
        <span
          className="ml-2 text-xs lg:text-sm"
        >
          New Message
        </span>
      </div>
    </div>
  )
}
