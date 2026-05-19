import { useState, useEffect } from 'react';
import { playTTS } from '../utils/tts';
import './Quiz.css';

const HANZI = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '人', '大', '小', '中', '上', '下', '日', '月', '水', '火', '山', '石', '田', '木', '林', '森', '土', '天', '雨', '风', '云', '鸟', '鱼', '虫', '犬', '马', '牛', '羊', '猪', '鸡', '狗', '猫', '兔', '龙', '蛇', '虎', '鼠'];

function generateQuestion() {
  const shuffled = [...HANZI].sort(() => Math.random() - 0.5);
  const target = shuffled[0];
  const options = shuffled.slice(0, 4);
  return { target, options };
}

export default function Quiz() {
  const [question, setQuestion] = useState(() => generateQuestion());
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [playing, setPlaying] = useState(false);
  const [wrongChar, setWrongChar] = useState<string | null>(null);

  useEffect(() => {
    playQuestion();
  }, []);

  async function playQuestion() {
    setPlaying(true);
    try {
      await playTTS(`哪个是${question.target}呢`);
    } catch (e) {
      console.error('TTS error:', e);
    }
    setPlaying(false);
  }

  function handleSelect(char: string) {
    if (feedback === 'correct') return;
    if (char === question.target) {
      setFeedback('correct');
      playTTS('正确').catch(console.error);
      setTimeout(() => {
        handleNext();
      }, 1000);
    } else {
      setWrongChar(char);
      playTTS(`答错了，你刚才按的是${char}啊`).catch(console.error);
      setTimeout(() => {
        setWrongChar(null);
      }, 5000);
    }
  }

  function handleNext() {
    setFeedback(null);
    setWrongChar(null);
    setQuestion(generateQuestion());
    setTimeout(playQuestion, 300);
  }

  return (
    <div className="quiz">
      <h2>请选择：哪个是「{question.target}」？</h2>
      <div className="options">
        {question.options.map((char) => (
          <button
            key={char}
            className={`option ${feedback ? (char === wrongChar ? 'wrong' : '') : ''}`}
            onClick={() => handleSelect(char)}
            disabled={feedback === 'correct'}
          >
            {char}
          </button>
        ))}
      </div>
      
      <button className="replay-button" onClick={playQuestion} disabled={playing}>
        {playing ? '播放中...' : '🔊 重新播放'}
      </button>
    </div>
  );
}