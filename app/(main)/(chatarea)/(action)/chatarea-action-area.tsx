import {currentlyEngaged, recent} from "@/app/(main)/(chatarea)/(action)/data";
import { MainChatareaRecent } from "@/app/(main)/(chatarea)/(action)/chatarea-recent";
import { MainChatareaNewButton } from "@/app/(main)/(chatarea)/(action)/chatarea-new-button";
import { MainChatareaSections } from "@/app/(main)/(chatarea)/(action)/chatarea-sections";
import { MainChatareaBreadcrumb } from "@/app/(main)/(chatarea)/(action)/main-chatarea-breadcrumb";
import { MainChatareaEngagement } from "@/app/(main)/(chatarea)/(action)/chatarea-engagement";

export const MainChatareaActionArea = () => {
  return (
    <div className="w-1/6 flex flex-col h-full absolute top-0 left-6">
      <MainChatareaBreadcrumb
        section={ currentlyEngaged.section }
        engagement={ currentlyEngaged.name }
      />
      <MainChatareaNewButton />
      <MainChatareaSections />
      <MainChatareaEngagement
        name={ currentlyEngaged.name }
        img={ currentlyEngaged.img }
      />
      <MainChatareaRecent
        data={ recent }
      />
    </div>
  )
}
