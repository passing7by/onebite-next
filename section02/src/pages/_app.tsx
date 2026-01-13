/**
 * React의 App 컴포넌트와 동일한 역할
 * 모든 page 역할을 하는 컴포넌트들의 부모 컴포넌트 (root 컴포넌트의 역할을 함)
 * 모든 component와 그 컴포넌트들이 갖고 있는 props를 매개변수로 받음
 * nextjs에서는 어떤 페이지를 렌더링하던간에 App 컴포넌트 밑에 page 역할을 하는 컴포넌트가 렌더링 됨
 */

import "@/styles/globals.css";
import type { AppProps } from "next/app";

// props로 Component와 pageProps라는 것을 받고 있음
// Component: 현재 페이지 역할을 할 컴포넌트
// pageProps: Component에 전달될 props들을 모두 객체로 보관한 것
export default function App({ Component, pageProps }: AppProps) {
  return <>
  {/* 어떤 페이지로 이동하건 아래 헤더 요소가 표시됨 */}
  <header>글로벌 헤더</header> 
  <Component {...pageProps} />
  </>;
}
