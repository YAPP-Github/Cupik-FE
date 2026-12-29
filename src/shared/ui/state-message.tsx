import type { ReactNode } from "react";

interface StateMessageProps {
  /** 24px 아이콘 */
  icon: ReactNode;
  title: string;
  description: string;
  action: ReactNode;
}

/** 보여 줄 내용이 없거나 불러오지 못했을 때 그 자리에 넣는 안내 */
export function StateMessage({ icon, title, description, action }: StateMessageProps): ReactNode {
  return (
    <div
      data-slot="state-message"
      className="flex w-full flex-col items-center gap-6 py-10 text-center"
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-grey-80 text-grey-50">
        {icon}
      </div>
      <div className="flex flex-col gap-1 break-keep">
        <p className="text-heading-2 leading-[1.2]">{title}</p>
        <p className="text-label-5 leading-[1.4] text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
