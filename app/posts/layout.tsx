import Link from "next/link";
import type { ReactNode } from "react";

export default function PostsLayout({ children }: LayoutProps<"/posts">): ReactNode {
  return (
    <section>
      <nav>
        <Link href="/posts">글 목록</Link>
      </nav>
      {children}
    </section>
  );
}
