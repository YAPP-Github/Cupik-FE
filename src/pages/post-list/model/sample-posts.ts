export interface Post {
  id: string;
  title: string;
  category: string;
}

export const SAMPLE_POSTS: Post[] = [
  { id: "1", title: "성수동 베이글 집", category: "food" },
  { id: "2", title: "제주 오름 코스", category: "travel" },
  { id: "3", title: "겨울 코트 고르기", category: "fashion" },
];
