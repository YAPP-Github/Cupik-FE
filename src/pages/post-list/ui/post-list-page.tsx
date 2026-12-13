import Link from "next/link";
import type { ReactNode } from "react";

export function PostListPage(): ReactNode {
  return (
    <>
      <h1>post list page</h1>
      <Link href="/posts/1">1번 글</Link>
    </>
  );
}
