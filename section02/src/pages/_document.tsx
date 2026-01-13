/**
 * 모든 페이지에 공통적으로 적용되어야 하는 next 앱의 html 코드를 설정하는 컴포넌트
 * 기존 React 앱에서의 index.html 과 비슷한 역할을 함
 */

import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    // html 태그에서 lang="en" -> lang="kr"로 변경 시 모든 페이지의 html 태그에 반영됨
    <Html lang="kr">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
