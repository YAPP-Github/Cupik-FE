/** Dialog 와 Popover 의 제목 줄·본문·버튼 줄은 시안에서 모양이 같다. 본문만 스크롤되고 제목과 버튼은 고정된다 */
export const POPUP_TITLE_CLASS = "shrink-0 px-6 pt-4 pr-14 pb-3 text-heading-2 leading-[1.2]";
export const POPUP_CLOSE_CLASS = "absolute top-3 right-5 text-grey-20";
export const POPUP_BODY_CLASS =
  "flex min-h-0 flex-col overflow-y-auto overscroll-contain px-6 py-4";
/** 버튼을 왼쪽부터 놓는다. 마지막 버튼이 주요 동작이고 남은 폭을 채운다 */
export const POPUP_FOOTER_CLASS = "flex shrink-0 gap-1 border-t px-4 py-3 *:last:flex-1";
