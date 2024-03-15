import {FiFilter, FiInfo, FiPhone, FiVideo} from "react-icons/fi";
import {CircleIndicator} from "@/app/_components/indicators/circle-indicator";
import {CircleIndicatorStatus} from "@/app/_components/indicators/enums/circle-indicator-status";

interface MainChatareaHeaderProps {
  contactName: string;
  lastSeen: string;
}

const actionIcons: {
  [key: string]: JSX.Element;
} = {
  'call': <FiPhone />,
  'video': <FiVideo />,
  'info': <FiInfo />,
}

export const MainChatareaHeader = ({
  contactName,
  lastSeen,
}: MainChatareaHeaderProps) => {
  return (
    <div
      className="flex flex-col mt-4 px-6"
    >
      <div
        className="flex items-center justify-between"
      >
        <h2
          className="relative text-neutral-800 text-xl font-bold"
        >
          Chat with { contactName }
        </h2>
        <div
          className="flex items-center justify-center rounded-lg py-2 px-3 border border-neutral-400/60 cursor-pointer"
        >
          <FiFilter />
          <span
            className="ml-2 text-sm text-neutral-800 font-semibold"
          >
          Filters
        </span>
        </div>
      </div>
      <div
        className="flex items-center justify-between mt-3"
      >
        <div
          className="flex items-center"
        >
          <CircleIndicator
            switchedOn={ lastSeen === 'Online' }
            status={ CircleIndicatorStatus.SUCCESS }
          />
          <h2
            className="ml-2 text-sm font-medium text-neutral-400"
          >
            { lastSeen === "Online" ? 'Online' : `Last seen ${ lastSeen }` }
          </h2>
        </div>
        <div
          className="flex items-center ml-4"
        >
          {
            Object.keys(actionIcons).map((name) => {
              const icon = actionIcons[name];

              return (
                <div
                  key={ name }
                  className="flex items-center justify-center bg-neutral-200/40 text-neutral-800 rounded-lg w-8 h-8 mx-1 cursor-pointer"
                >
                  { icon }
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}
