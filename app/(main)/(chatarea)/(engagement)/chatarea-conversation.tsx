import {useState} from "react";
import {FiLock} from "react-icons/fi";

export const MainChatareaConversation = () => {
  const [chatSelected, setChatSelected] = useState(false);

  return (
    <div
      className="h-full my-6 mx-6 rounded-xl border border-neutral-400/60"
    >
      {
        chatSelected ? (
          <div>

          </div>
        ) : (
          <div
            className="relative h-full flex flex-col items-center justify-center"
          >
            <p
              className="text-neutral-800 text-xl font-semibold mb-2"
            >
              Chatabulous for the fabulous
            </p>
            <p
              className="text-neutral-400 text-sm font-medium"
            >
              Select a chat to begin interacting with a conversation!
            </p>
            <div
              className="absolute bottom-12 flex items-center justify-center text-neutral-400 text-xs"
            >
              <FiLock />
              <p
                className="ml-2"
              >
                End-to-end encrypted
              </p>
            </div>
          </div>
        )
      }
    </div>
  )
}
