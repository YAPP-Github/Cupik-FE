import type { ReactNode } from "react";

import { StarIcon } from "./icons";
import { Toggle } from "./toggle";

interface FavoriteToggleProps {
  /** 화면 읽기 프로그램이 읽는 대상 이름. 예: 매거진 이름 */
  targetName: string;
  favorited: boolean;
  onFavoritedChange: (favorited: boolean) => void;
}

export function FavoriteToggle({
  targetName,
  favorited,
  onFavoritedChange,
}: FavoriteToggleProps): ReactNode {
  return (
    <Toggle
      variant="plain"
      aria-label={`${targetName} 즐겨찾기`}
      pressed={favorited}
      onPressedChange={onFavoritedChange}
      className="size-6 text-grey-50 aria-pressed:text-marked"
    >
      <StarIcon className="group-aria-pressed/toggle:fill-current" />
    </Toggle>
  );
}
