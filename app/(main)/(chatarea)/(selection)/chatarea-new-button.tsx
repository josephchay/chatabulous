import { FiEdit2 } from "react-icons/fi";

export const MainChatareaNewButton = () => {
  return (
    <div
      className="flex font-medium cursor-pointer"
    >
      <div
        className="w-3/4 max-w-40 h-11 flex items-center justify-center rounded-xl text-sm bg-neutral-800 text-neutral-50"
      >
        <FiEdit2
          size={ 18 }
        />
        <span
          className="ml-2"
        >
          New Message
        </span>
      </div>
    </div>
  )
}
