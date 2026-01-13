/**
 * 검색 페이지 (쿼리 스트링을 쓰는 페이지)
 * 검색시에는 기본적으로 경로 맨 뒤에 쿼리 스트링이 붙음
 */

// useRouter 훅을 사용하면 router 객체에 접근할 수 있음
// router 객체는 라우팅 관련 메서드, 쿼리스트링 정보 등 라우팅과 관련된 정보들을 갖고 있음
// next/router 패키지에 있는 것 -> 페이지 라우터
// next/nevigation 패키지에 있는 것 -> 앱 라우터
// 페이지 라우터를 사용할 것이므로 next/router 패키지에 있는 것을 import
import { useRouter } from "next/router";

export default function Page(){
  const router = useRouter(); // router라는 변수에 router 객체가 저장됨

  console.log(router);
  // back, push: 라우팅 관련 메서드
  // query: 쿼리스트링에 대한 정보
  // url에 쿼리스트링이 있으면 router 객체가 두 번 출력됨
  // 그 이유는? 쿼리스트링 정보를 불러오기 전에 한 번 렌더링 되고, 불러온 후에 한 번 더 렌더링 되기 때문

  // const q = router.query.q;
  const { q } = router.query; // 윗줄의 코드와 동일한 역할 (구조분해할당 문법)

  return <h1>Search { q }</h1>; // 꺼내온 쿼리스트링 값을 화면에 렌더링
}