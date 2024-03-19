import { ConversationType } from "@/app/enums/conversation-type";
import { capitalize } from "@/app/utils/strings";

interface MainChatareaBreadcrumbProps {
  section?: ConversationType;
  engagement?: string;
}

export const MainChatareaBreadcrumb = ({
  section,
  engagement,
}: MainChatareaBreadcrumbProps) => {
  const defaultSection = section ? capitalize(section) : capitalize(ConversationType.DIRECTS);
  const defaultEngagement = engagement || null;

  return (
    <div
      className="text-sm lg:text-base text-nowrap text-neutral-400 font-medium"
    >
      <span>
        { defaultSection }
      </span>
      {defaultEngagement && (
        <>
          <span>
            &nbsp; / &nbsp;
          </span>
          <span
            className="text-neutral-800"
          >
            { defaultEngagement }
          </span>
        </>
      )}
    </div>
  )
}
