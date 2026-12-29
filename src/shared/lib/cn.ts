import { createCn } from "cn/config";

/**
 * 클래스를 합치고, 겹치면 뒤에 쓴 것을 남긴다.
 * app/globals.css 의 타이포 토큰(`text-label-5` 등)을 글자 크기로 등록한다. 등록하지 않으면 글자 색으로 오해해
 * `text-label-5 text-primary-foreground` 에서 앞의 것을 지운다. 타이포 토큰을 더하거나 빼면 여기도 맞춘다.
 * shadcn CLI 가 만든 컴포넌트는 `cn` 패키지를 바로 import 하므로 이 함수로 바꾼다.
 */
export const cn = createCn({
  extend: {
    theme: {
      text: [
        "title-1",
        "heading-1",
        "heading-2",
        "heading-3",
        "heading-4",
        "body-1",
        "body-2",
        "body-3",
        "label-1",
        "label-2",
        "label-3",
        "label-4",
        "label-5",
        "label-6",
        "label-7",
        "caption-1",
        "caption-2",
      ],
    },
  },
});
