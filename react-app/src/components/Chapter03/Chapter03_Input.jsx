import { useState } from "react";
// 사용자가 인풋요소에 값을 입력할 때 마다 적절한 메시지를 화면상에 출력
const Chapter03_Input = () => {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("값을 입력해주세요.");

  const inputHandler = (e) => {
    //console.log(e.target.value);
    setText(e.target.value);

    if (e.target.value.length > 10) {
      setMessage("메시지가 너무 깁니다.");
    }
  };
  return (
    <>
      <h2>값을 입력 받아보아용</h2>
      <br />
      <br />
      <input type="text" onChange={inputHandler} />
      <br />
      <br />
      <span>사용자가 입력한 값 : {text}</span>
      <br />
      <span>안내 메시지 : {message}</span>
      <br />
      <br />
    </>
  );
};

export default Chapter03_Input;
