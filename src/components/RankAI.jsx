import React, { useEffect, useState } from "react";

//12월3일 - test
const RankAI = () => {
  // logic
  const initialAgentList = [
    {
      id: 1,
      name: "Codex",
      company: "OpenAI",
      rank: 1,
    },
    {
      id: 2,
      name: "Claude Code",
      company: "Anthropic",
      rank: 2,
    },
    {
      id: 3,
      name: "Antigravity",
      company: "Google",
      rank: 3,
    },
    {
      id: 4,
      name: "Pickle",
      company: "Y Combinator",
      rank: 4,
    },
  ];

  const [agentList, setAgentList] = useState([]);

  /**
   * useEffect: 컴포넌트가 렌더링 된 이후에 혹은 state의 변경을 감지하여 실행하게 도와주는 함수
   */

  // useEffect(() => {
  //   // 1. dependancy list의 state 변경이 일어날때마다 실행
  // }, [agentList])

  useEffect(() => {
    // 2. 처음 렌더링 됐을때 딱 한번 실행
    setAgentList(initialAgentList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // view
  return (
    <div>
      <h2>요즘 핫한 AI 에이전트 모음</h2>
      {agentList.map((item) => (
        <div
          key={item.id}
          className="border border-red-400 p-1 m-1 inline-block bg-amber-200"
        >
          <h4>
            {item.name} - {item.rank}위
          </h4>
          <p>개발사: {item.company}</p>
        </div>
      ))}
    </div>
  );
};

export default RankAI;
