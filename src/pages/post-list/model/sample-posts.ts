import type { PostCategory } from "./post-category";

export interface Post {
  id: string;
  title: string;
  category: PostCategory;
}

/** 백엔드 API 가 생기기 전까지 쓰는 예시 글 */
export const SAMPLE_POSTS: readonly Post[] = [
  { id: "1", title: "성수동 새로 생긴 베이글 집", category: "food" },
  { id: "2", title: "가을 제주 오름 코스", category: "travel" },
  { id: "3", title: "올겨울 코트 고르는 법", category: "fashion" },
  { id: "4", title: "을지로 노포 냉면 세 곳", category: "food" },
];

/** 필터가 "all" 이면 모든 글, 아니면 그 카테고리 글만 */
export function filterPostsByCategory(
  posts: readonly Post[],
  categoryFilter: "all" | PostCategory,
): readonly Post[] {
  return categoryFilter === "all"
    ? posts
    : posts.filter((post) => post.category === categoryFilter);
}
