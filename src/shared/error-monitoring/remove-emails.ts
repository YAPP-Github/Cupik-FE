// URL 에 인코딩된 주소(user%40example.com)도 찾는다
const EMAIL_PATTERN = /[\w.+-]+(?:@|%40)[\w-]+(?:\.[\w-]+)+/gi;

/** 글 안의 이메일 주소를 지운다. 요청 URL 이나 입력값이 에러 메시지에 섞여 들어올 수 있다 */
export function removeEmails(text: string): string {
  return text.replaceAll(EMAIL_PATTERN, "[email]");
}
