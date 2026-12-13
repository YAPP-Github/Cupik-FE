/**
 * union 을 끝까지 나눴는지 컴파일 타임에 확인한다. switch 의 default 에서 부른다.
 * union 에 멤버가 늘면 그 멤버가 never 가 아니게 되어 이 호출이 컴파일 에러가 된다.
 * 런타임에 여기 오면 타입과 다른 값이 들어온 버그다.
 */
export function exhaustiveTypeChecker(unhandledMember: never): never {
  throw new Error(`처리하지 않은 union 멤버: ${String(unhandledMember)}`);
}
