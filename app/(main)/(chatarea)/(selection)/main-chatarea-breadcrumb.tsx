import { capitalize } from "@/app/utils/strings";
import {SectionType} from "@/app/enums/section-type";

interface MainChatareaBreadcrumbProps {
  section: SectionType;
  engagement?: string;
}

export const MainChatareaBreadcrumb = ({
  section,
  engagement,
}: MainChatareaBreadcrumbProps) => {
  const defaultEngagement = engagement || null;

  return (
    <div
      className="text-sm lg:text-base text-nowrap text-neutral-400 font-medium"
    >
      <span>
        { capitalize(section) }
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
