interface MainChatareaBreadcrumbProps {
  section: string;
  engagement: string;
}

export const MainChatareaBreadcrumb = ({
  section,
  engagement,
}: MainChatareaBreadcrumbProps) => {
  return (
    <div
      className="my-6 text-neutral-400 font-medium"
    >
      { section } / &nbsp;
      <span
        className="text-neutral-800"
      >
        { engagement }
      </span>
    </div>
  )
}
