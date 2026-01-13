/**
 * url 파라미터를 갖는 동적 경로에 대응하는 페이지
 * 
 * [segmentName]: 한 개의 경로에만 대응함 (ex. ~/book/13)
 * [...segmentName]: Catch All Segment -> 인덱스 경로에는 대응하지 않음 (ex. ~/book/13, ~/book/13/qwer ...)
 * [[...segmentName]]: Optional Catch All Segment -> 인덱스 경로에도 대응 (ex. ~/book, ~/book/13, ~/book/13/qwer ...)
 */

import { useRouter } from "next/router";

export default function Page(){
  const router = useRouter();
  console.log(router);
  const { id } = router.query;
  console.log(id); // 경로가 여러 개일 경우, 배열 형태로 출력됨

  return <h1>Book { id }</h1>;
}