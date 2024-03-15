import { recent } from "@/app/(main)/(chatarea)/(selection)/data";
import { MainChatareaRecent } from "@/app/(main)/(chatarea)/(selection)/chatarea-recent";
import { MainChatareaNewButton } from "@/app/(main)/(chatarea)/(selection)/chatarea-new-button";
import { MainChatareaSections } from "@/app/(main)/(chatarea)/(selection)/chatarea-sections";
import { MainChatareaBreadcrumb } from "@/app/(main)/(chatarea)/(selection)/main-chatarea-breadcrumb";
import { MainChatareaSelectedContact } from "@/app/(main)/(chatarea)/(selection)/chatarea-selected-contact";
import { current } from "@/app/(main)/(chatarea)/(engagement)/data";

export const MainChatareaActionArea = () => {
  return (
    <div
      className="w-1/6 flex flex-col h-full ml-6 select-none"
    >
      <div
        className="mt-6 mb-12"
      >
        <MainChatareaBreadcrumb
          section={ current.section }
          engagement={ current.other.name }
        />
      </div>
      <MainChatareaNewButton />
      <div
        className='mt-6 ml-2'
      >
        <MainChatareaSections />
      </div>
      <MainChatareaSelectedContact
        name={ current.other.name }
        img={ current.other.img }
      />
      <MainChatareaRecent
        data={ recent }
      />
    </div>
  )
}
