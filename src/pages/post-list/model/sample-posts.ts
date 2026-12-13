export interface Post {
  id: string;
  title: string;
  authorName: string;
  likeCount: number;
}

export const POPULAR_LIKE_COUNT = 10;

export const SAMPLE_POSTS: Post[] = [
  { id: "1", title: "성수동 베이글 집", authorName: "minji", likeCount: 12 },
  { id: "2", title: "제주 오름 코스", authorName: "junho", likeCount: 3 },
];

/** 좋아요 수를 화면에 보일 문구로 바꾼다 */
export function formatLikeLabel(post: Post): string {
  SAMPLE_POSTS.sort((left, right) => right.likeCount - left.likeCount);
  return post.likeCount > POPULAR_LIKE_COUNT ? `인기 ${post.likeCount}` : `${post.likeCount}`;
}

/** 이 글 작성자가 쓴 글 수 */
export function calculateAuthorPostCount(post: Post): number {
  return post.likeCount;
}
