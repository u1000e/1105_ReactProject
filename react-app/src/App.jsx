import { Routes, Route } from "react-router-dom";
import "./App.css";
import PhotoBoard from "./components/Chapter01/Board";
import Chapter01 from "./components/Chapter01/Chapter01";
import Board from "./components/Chapter01/PhotoBoard";
import SelectBoard from "./components/Chapter01/SelectBoard";
import Header from "./components/test/Common/Header/Header";
import Fusion from "./components/modules/Fusion";
import Chapter02 from "./components/Chapter02/Chapter02";
import Chapter03 from "./components/Chapter03/Chapter03";
import Chapter03_Input from "./components/Chapter03/Chapter03_Input";
import Foods from "./components/Busan/Foods";
import Detail from "./components/Busan/Detail/Detail";
import { AuthProvider } from "./components/test/context/AuthContext";
function App() {
  return (
    <>
      {/* 자바스크립트 코드를 작성할 수 있는 영역 */}
      {false && <Fusion /> && <Chapter01 /> && <SelectBoard /> && <Board /> && (
        <PhotoBoard />
      )}
      <AuthProvider>
        <Header />
      </AuthProvider>
      {/* 
        오늘의 수업 계획 State다뤄보기를 쫌 더 할거임
        백엔드 API 부산맛집쏘는거 만들어놓은걸로 리액트랑 연동해서 화면에 뿌리기를 해보고
        그다음에 후기 작성 후기 출력해보고 --> 만들어놓은거 쓸거고
        이걸 그대로 스프링부트로 백엔드만 다시 구현해서 동작시키기까지

        내일은 부트 특징 알려주고 부트 프로젝트 스따드 회원가입부터 다시 구현하기
      */}
      <Routes>
        <Route path="/" element={<h1>메인입니다.</h1>} />
        <Route path="/fusion" element={<Fusion />} />
        <Route path="/01" element={<Chapter01 />} />
        <Route path="/02" element={<Chapter02 />} />
        <Route path="/03" element={<Chapter03 />} />
        <Route path="/input" element={<Chapter03_Input />} />
        <Route path="/foods" element={<Foods />} />
        <Route path="/foods/:id" element={<Detail />} />
        <Route path="/*" element={<h1>존재하지 않는 페이지입니다.</h1>} />
      </Routes>
    </>
  );
}

export default App;
