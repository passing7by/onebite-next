/**
 * React의 App 컴포넌트와 동일한 역할
 * 모든 page 역할을 하는 컴포넌트들의 부모 컴포넌트 (root 컴포넌트의 역할을 함)
 * 모든 component와 그 컴포넌트들이 갖고 있는 props를 매개변수로 받음
 * nextjs에서는 어떤 페이지를 렌더링하던간에 App 컴포넌트 밑에 page 역할을 하는 컴포넌트가 렌더링 됨
 */

import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

// props로 Component와 pageProps라는 것을 받고 있음
// Component: 현재 페이지 역할을 할 컴포넌트
// pageProps: Component에 전달될 props들을 모두 객체로 보관한 것
export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  
  const onClickButton = () => {
    router.push("/test"); // ~/test 경로로 페이지 이동
    // push 메서드 외에도 다음의 메서드들이 있음:
    // replace: 뒤로 가기를 방지하며 페이지 이동
    // back: 페이지를 뒤로 이동
  };

  useEffect(() => {
    router.prefetch('/test');
  }, []);
  
  return <>
  {/* 어떤 페이지로 이동하건 아래 헤더 요소가 표시됨 */}
  <header>
    {/* a 태그는 CSR 방식이 아닌 일반적인 방식(SSR)으로 페이지를 이동시킴 */}
    {/* <a></a>  */}
    {/* CSR 방식으로 페이지를 이동시키기 위해 Link 컴포넌트 사용 */}
    <Link href={"/"}>index</Link>
    &nbsp;
    <Link href={"/search"} prefetch={false}>search</Link>
    &nbsp;
    <Link href={"/book/1"}>book/1</Link>
    <div>
      <button onClick={onClickButton}>/test 페이지로 이동</button>
    </div>
  </header>
  <Component {...pageProps} />
  </>;
}
