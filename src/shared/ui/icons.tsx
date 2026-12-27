import type { ComponentProps, ReactNode } from "react";

/**
 * Figma 「Design System」의 Icon 표에서 내보낸 아이콘. 크기는 표의 크기이고 색은 글자 색(`currentColor`)을 따른다.
 * 같은 모양이 크기만 다르게 두 개 있으면 선 굵기가 다르므로 늘리거나 줄이지 않고 맞는 크기를 쓴다.
 * 표에 없는 아이콘은 lucide-react 에서 고르고 `size-*` 로 크기를 정한다. 버튼이 아이콘 크기를 바꾸지 않는다.
 */
type IconProps = Omit<ComponentProps<"svg">, "viewBox" | "children">;

export function LogoIcon(props: IconProps): ReactNode {
  return (
    <svg width="75" height="28" viewBox="0 0 75 28" fill="none" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M1.83008 11.936C1.83008 6.15221 6.5623 1.41999 12.3461 1.41999C16.5525 1.41999 20.2332 3.68924 22.032 7.6466H17.7979C16.4142 5.8478 14.8091 5.07293 12.4291 5.07293C8.52714 5.07293 5.64906 8.11705 5.64906 11.9637C5.64906 15.7827 8.74853 18.9375 12.5122 18.9375C14.477 18.9375 15.916 18.2733 17.5765 16.5299H22.032C20.4269 20.2658 16.7739 22.5904 12.5952 22.5904C6.61765 22.5904 1.83008 17.8306 1.83008 11.936ZM22.7037 15.1185V6.8994H26.3843V14.399C26.3843 18.4671 27.5189 19.2142 29.2901 19.2142C30.5354 19.2142 31.5316 18.6884 32.0851 17.8029C32.5002 17.111 32.6663 16.1701 32.6663 14.1223V6.8994H36.3469V22.2307H32.943V20.764C31.5593 22.12 30.397 22.5904 28.5429 22.5904C24.9729 22.5904 22.7037 20.5149 22.7037 15.1185ZM37.9135 27.3503V6.8994H41.2897V8.6982C42.4796 7.31451 44.2508 6.53964 46.3263 6.53964C50.7541 6.53964 53.9643 9.88817 53.9643 14.5097C53.9643 19.1589 50.7264 22.5904 46.2986 22.5904C44.4168 22.5904 42.9778 22.037 41.5941 20.7917V27.3503H37.9135ZM41.3727 14.5374C41.3727 17.2217 43.3099 19.2142 45.9112 19.2142C48.3465 19.2142 50.256 17.1941 50.256 14.5927C50.256 11.936 48.3465 9.91585 45.8559 9.91585C43.3099 9.91585 41.3727 11.9084 41.3727 14.5374ZM54.7988 22.2307V6.8994H58.4794V22.2307H54.7988ZM54.8265 4.6855V1.00488H58.5071V4.6855H54.8265ZM60.0633 22.2307V1.77975H63.7439V14.1223L68.6422 6.8994H73.0423L67.5629 14.399L73.9279 22.2307H68.9743L63.7439 15.0632V22.2307H60.0633Z"
      />
    </svg>
  );
}

export function MoreIcon(props: IconProps): ReactNode {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M7.4 12a1.45 1.5 0 1 1-2.9 0 1.45 1.5 0 0 1 2.9 0Zm6.05 0a1.45 1.5 0 1 1-2.9 0 1.45 1.5 0 0 1 2.9 0Zm6.05 0a1.45 1.5 0 1 1-2.9 0 1.45 1.5 0 0 1 2.9 0Z"
      />
    </svg>
  );
}

export function SearchSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={16} strokeWidth={1.5} {...props}>
      <path d="M11.285 11.3599L13.6004 13.5999M12.8537 7.62657C12.8537 10.5132 10.5137 12.8532 7.62706 12.8532C4.74045 12.8532 2.40039 10.5132 2.40039 7.62657C2.40039 4.73996 4.74045 2.3999 7.62706 2.3999C10.5137 2.3999 12.8537 4.73996 12.8537 7.62657Z" />
    </StrokeIcon>
  );
}

export function SearchIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={24} strokeWidth={2} {...props}>
      <path d="M16.9265 17.0401L20.3996 20.4001M19.2796 11.4401C19.2796 15.77 15.7695 19.2801 11.4396 19.2801C7.1097 19.2801 3.59961 15.77 3.59961 11.4401C3.59961 7.11019 7.1097 3.6001 11.4396 3.6001C15.7695 3.6001 19.2796 7.11019 19.2796 11.4401Z" />
    </StrokeIcon>
  );
}

export function BookmarkSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={18} strokeWidth={1.5} {...props}>
      <path d="M9 11.6452L13.2502 15.4418C13.4918 15.6577 13.875 15.4862 13.875 15.1622V4C13.875 3.17157 13.2034 2.5 12.375 2.5H5.625C4.79657 2.5 4.125 3.17157 4.125 4V15.1622C4.125 15.4862 4.50819 15.6577 4.74982 15.4418L9 11.6452Z" />
    </StrokeIcon>
  );
}

export function ChevronDownSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={18} strokeWidth={1.5} {...props}>
      <path d="M5.25 7.5L9.00061 10.935L12.75 7.5" />
    </StrokeIcon>
  );
}

export function FilterSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={18} strokeWidth={1.5} {...props}>
      <path d="M12 3V9.75M12 12.75V15M6 8.25V15M6 3V5.25" />
      <circle cx="6" cy="6.75" r="1.5" />
      <circle cx="12" cy="11.25" r="1.5" />
    </StrokeIcon>
  );
}

export function ImageErrorSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={18} strokeWidth={1.5} {...props}>
      <path d="M4.76471 15.6618L11.8897 8.95588L15.2426 12.3088M4.76471 15.6618H13.1471C14.5359 15.6618 15.6618 14.5359 15.6618 13.1471V8.11765M4.76471 15.6618C3.37587 15.6618 2.25 14.5359 2.25 13.1471V4.76471C2.25 3.37587 3.37587 2.25 4.76471 2.25H10.2132M16.5 5.60294L14.8235 3.92647M14.8235 3.92647L13.1471 2.25M14.8235 3.92647L13.1471 5.60294M14.8235 3.92647L16.5 2.25M7.27941 6.02206C7.27941 6.71647 6.71648 7.27941 6.02206 7.27941C5.32764 7.27941 4.76471 6.71647 4.76471 6.02206C4.76471 5.32764 5.32764 4.76471 6.02206 4.76471C6.71648 4.76471 7.27941 5.32764 7.27941 6.02206Z" />
    </StrokeIcon>
  );
}

export function AlertIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={24} strokeWidth={2} {...props}>
      <path d="M12 12.0001L12 16.5M12 8.66462V8.62507M3 17.625L3 6.37498C3 4.51103 4.51104 3 6.375 3L17.625 3C19.489 3 21 4.51103 21 6.37498L21 17.625C21 19.489 19.489 21 17.625 21H6.375C4.51104 21 3 19.489 3 17.625Z" />
    </StrokeIcon>
  );
}

export function AdIcon(props: IconProps): ReactNode {
  return (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M9.13234 6.12H9.42234C9.60901 6.12 9.77901 6.11667 9.93234 6.11C10.0923 6.09667 10.2423 6.08 10.3823 6.06C10.5223 6.03333 10.659 5.99667 10.7923 5.95C10.9323 5.90333 11.0757 5.84 11.2223 5.76C11.4023 5.66 11.5623 5.53667 11.7023 5.39C11.8423 5.23667 11.959 5.07 12.0523 4.89C12.1457 4.71 12.2157 4.52 12.2623 4.32C12.309 4.12 12.3323 3.92 12.3323 3.72C12.3323 3.36 12.259 3.02 12.1123 2.7C11.9723 2.38 11.7823 2.11333 11.5423 1.9C11.2557 1.64 10.9323 1.47333 10.5723 1.4C10.219 1.32 9.82568 1.28 9.39234 1.28H9.13234V6.12ZM7.76234 0H9.44234C9.89568 0 10.289 0.0266665 10.6223 0.0799996C10.9557 0.133333 11.2423 0.203333 11.4823 0.29C11.7223 0.376667 11.9223 0.47 12.0823 0.57C12.2423 0.67 12.3757 0.766666 12.4823 0.86C12.6557 1.01333 12.8157 1.19333 12.9623 1.4C13.1157 1.60667 13.2457 1.83333 13.3523 2.08C13.4657 2.32667 13.5523 2.59 13.6123 2.87C13.6723 3.15 13.7023 3.43333 13.7023 3.72C13.7023 4.05333 13.659 4.38 13.5723 4.7C13.4923 5.02 13.3757 5.32 13.2223 5.6C13.069 5.88 12.8823 6.13333 12.6623 6.36C12.4423 6.58667 12.199 6.77333 11.9323 6.92C11.759 7.01333 11.5723 7.09333 11.3723 7.16C11.179 7.22 10.9757 7.27 10.7623 7.31C10.549 7.34333 10.3323 7.36667 10.1123 7.38C9.89234 7.39333 9.67901 7.4 9.47234 7.4H7.76234V0Z"
      />
      <path
        fill="currentColor"
        d="M2.76 4.2H4.46L3.62 1.93H3.6L2.76 4.2ZM3.08 0H4.15L7.25 7.4H5.74L4.95 5.49H2.3L1.51 7.4H0L3.08 0Z"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={24} strokeWidth={2} {...props}>
      <path d="M18 6L6 18M18 18L6 6" />
    </StrokeIcon>
  );
}

export function CloseSmallIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={16} strokeWidth={1.33333} {...props}>
      <path d="M12 4L4 12M12 12L4 4" />
    </StrokeIcon>
  );
}

export function CheckIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={20} strokeWidth={1.5} {...props}>
      <path d="M14.4053 6.8813L9.199 13.6089L5.5947 9.1655" />
    </StrokeIcon>
  );
}

export function StarIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={24} strokeWidth={2} {...props}>
      <path d="M11.4951 2.7138C11.7017 2.2953 12.2985 2.2953 12.5051 2.7138L15.1791 8.1319C15.2611 8.2981 15.4196 8.4133 15.6031 8.44L21.5823 9.3088C22.0442 9.3759 22.2286 9.9436 21.8944 10.2694L17.5678 14.4868C17.4351 14.6162 17.3745 14.8026 17.4058 14.9852L18.4272 20.9403C18.5061 21.4004 18.0233 21.7512 17.6101 21.534L12.2621 18.7224C12.0981 18.6361 11.9021 18.6361 11.738 18.7224L6.39 21.534C5.9769 21.7512 5.494 21.4004 5.5729 20.9403L6.5943 14.9852C6.6256 14.8026 6.5651 14.6162 6.4324 14.4868L2.1057 10.2694C1.7715 9.9436 1.9559 9.3759 2.4178 9.3088L8.3971 8.44C8.5805 8.4133 8.7391 8.2981 8.8211 8.1319L11.4951 2.7138Z" />
    </StrokeIcon>
  );
}

export function ChevronLeftTinyIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={14} strokeWidth={1} {...props}>
      <path d="M8 4.5L5.71 7.00041L8 9.5" />
    </StrokeIcon>
  );
}

export function ChevronRightTinyIcon(props: IconProps): ReactNode {
  return (
    <StrokeIcon size={14} strokeWidth={1} {...props}>
      <path d="M6 9.5L8.29 6.99959L6 4.5" />
    </StrokeIcon>
  );
}

interface StrokeIconProps extends IconProps {
  /** 가로와 세로 크기(px). 그림의 좌표도 이 크기를 기준으로 적는다 */
  size: number;
  children: ReactNode;
}

function StrokeIcon({ size, children, ...props }: StrokeIconProps): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}
