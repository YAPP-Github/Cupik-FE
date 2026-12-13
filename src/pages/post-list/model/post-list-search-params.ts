import { createLoader, createSerializer, parseAsStringLiteral } from "nuqs/server";

import { POST_CATEGORIES } from "./post-category";

/** 카테고리 필터. "all" 은 거르지 않는다는 뜻이고, 기본값이라 URL 에 적히지 않는다 */
export const POST_LIST_CATEGORY_FILTERS = ["all", ...POST_CATEGORIES] as const;
export type PostListCategoryFilter = (typeof POST_LIST_CATEGORY_FILTERS)[number];

const POST_LIST_SEARCH_PARAMS = {
  category: parseAsStringLiteral(POST_LIST_CATEGORY_FILTERS).withDefault("all"),
};

export const loadPostListSearchParams = createLoader(POST_LIST_SEARCH_PARAMS);
export const serializePostListSearchParams = createSerializer(POST_LIST_SEARCH_PARAMS);
