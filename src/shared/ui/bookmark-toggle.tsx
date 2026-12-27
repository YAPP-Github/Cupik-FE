import type { ReactNode } from "react";

import { BookmarkSmallIcon } from "./icons";
import { Toggle } from "./toggle";

interface BookmarkToggleProps {
  bookmarked: boolean;
  onBookmarkedChange: (bookmarked: boolean) => void;
}

/** 이미지 위에 얹는 북마크 버튼 */
export function BookmarkToggle({ bookmarked, onBookmarkedChange }: BookmarkToggleProps): ReactNode {
  return (
    <Toggle
      variant="plain"
      aria-label="북마크"
      pressed={bookmarked}
      onPressedChange={onBookmarkedChange}
      className="size-6.5 rounded-full bg-opacity-25 text-grey-100 hover:bg-opacity-50 aria-pressed:text-marked"
    >
      <BookmarkSmallIcon className="group-aria-pressed/toggle:fill-current" />
    </Toggle>
  );
}
