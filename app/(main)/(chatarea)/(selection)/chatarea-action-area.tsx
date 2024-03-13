import {currentlyEngaged, recent} from "@/app/(main)/(chatarea)/(selection)/data";
import { MainChatareaRecent } from "@/app/(main)/(chatarea)/(selection)/chatarea-recent";
import { MainChatareaNewButton } from "@/app/(main)/(chatarea)/(selection)/chatarea-new-button";
import { MainChatareaSections } from "@/app/(main)/(chatarea)/(selection)/chatarea-sections";
import { MainChatareaBreadcrumb } from "@/app/(main)/(chatarea)/(selection)/main-chatarea-breadcrumb";
import { MainChatareaSelectedContact } from "@/app/(main)/(chatarea)/(selection)/chatarea-selected-contact";

export const MainChatareaActionArea = () => {
  return (
    <div
      className="w-1/6 flex flex-col h-full ml-6 select-none"
    >
      <div
        className="mt-6 mb-12"
      >
        <MainChatareaBreadcrumb
          section={ currentlyEngaged.section }
          engagement={ currentlyEngaged.name }
        />
      </div>
      <MainChatareaNewButton />
      <div
        className='mt-6 ml-2'
      >
        <MainChatareaSections />
      </div>
      <MainChatareaSelectedContact
        name={ currentlyEngaged.name }
        img={ currentlyEngaged.img }
      />
      <MainChatareaRecent
        data={ recent }
      />
    </div>
  )
}
