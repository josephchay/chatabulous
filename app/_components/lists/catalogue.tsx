import {ReactNode, useRef} from "react";
import {useClickOutside} from "@/app/hooks/useClickOutside";
import {cn} from "@/lib/utils";

interface ItemProps {
  icon: ReactNode;
  label: string;
}

interface CatalogueProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  items: ItemProps[];
}

const Item = ({
  icon,
  label,
}: ItemProps) => {
  return (
    <div
      className="flex items-center justify-start p-2 rounded-md text-xs im:text-[.8rem] font-medium hover:bg-neutral-200/60 cursor-default"
    >
      <div
        className="mr-3"
      >
        { icon }
      </div>
      <div>
        { label }
      </div>
    </div>
  )
}
export const Catalogue = ({
  isOpen,
  setIsOpen,
  items,
}: CatalogueProps) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useClickOutside(ref, () => {
    if (isOpen) {
      setIsOpen(false);
    }
  });

  return (
    <div
      ref={ ref }
      className={cn(
        "flex flex-col rounded-lg p-2 bg-neutral-100 select-none",
        isOpen ? "opacity-100 visible scale-100" : "opacity-0 hidden scale-90"
      )}
    >
      {items.map((link: ItemProps, index: number) => (
        <Item
          key={ index }
          icon={ link.icon }
          label={ link.label }
        />
      ))}
    </div>
  )
}
