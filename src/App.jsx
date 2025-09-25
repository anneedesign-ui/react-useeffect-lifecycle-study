import './App.css';
import { useEffect, useState } from 'react';

function Counter() {
  const [counter, setCounter] = useState(1);
  const [counter2, setCounter2] = useState(100);

  useEffect(() => {
    console.log('✨ Counter 컴포넌트가 마운트되었습니다!');
  }, []);

  useEffect(() => {
    console.log(`📊 counter 값: ${counter}`);
  }, [counter]);

  useEffect(() => {
    console.log(`📈 counter2 값: ${counter2}`);
  }, [counter2]);

  useEffect(() => {
    console.log('🔄 렌더링됨');
  });

  useEffect(() => {
    return () => {
      console.log('👋 Counter 언마운트');
    };
  }, []);

  return (
    <div className="counter-component">
      <h2>Counter 컴포넌트</h2>
      
      <div className="counter-display">
        <p>
          Counter 1: 
          <span className="counter-value">{counter}</span>
        </p>
        <div className="button-group">
          <button 
            className="counter-btn primary" 
            onClick={() => setCounter(counter + 1)}
          >
            Counter 1 증가
          </button>
          <button 
            className="counter-btn secondary" 
            onClick={() => setCounter(counter - 1)}
          >
            Counter 1 감소
          </button>
        </div>
      </div>

      <div className="counter-display">
        <p>
          Counter 2: 
          <span className="counter-value">{counter2}</span>
        </p>
        <div className="button-group">
          <button 
            className="counter-btn success" 
            onClick={() => setCounter2(counter2 + 10)}
          >
            Counter 2 +10
          </button>
          <button 
            className="counter-btn warning" 
            onClick={() => setCounter2(counter2 - 10)}
          >
            Counter 2 -10
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [showCounter, setShowCounter] = useState(false);

  useEffect(() => {
    console.log('🚀 App 마운트');
  }, []);

  useEffect(() => {
    console.log(`상태: ${showCounter ? '보이기' : '숨기기'}`);
  }, [showCounter]);

  return (
    <div className="App">
      <div className="app-content">
        <h1>useEffect 생명주기 학습</h1>
        
        <div className="toggle-container">
          <button 
            className={`toggle-btn ${showCounter ? 'show' : 'hide'}`}
            onClick={() => setShowCounter(!showCounter)}
          >
            {showCounter ? 'Counter 숨기기' : 'Counter 보이기'}
          </button>
        </div>

        {showCounter && <Counter />}
        
        <div className="learning-section">
          <h3>학습 포인트</h3>
          <ul>
            <li>브라우저 콘솔을 열어 로그를 확인해보세요!</li>
            <li>"Counter 보이기" 버튼으로 마운트/언마운트를 테스트해보세요</li>
            <li>Counter 버튼들을 클릭하여 state 변경을 관찰해보세요</li>
            <li>각각의 useEffect가 언제 실행되는지 확인해보세요</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
