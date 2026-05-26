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
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    playQuestion(question.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (showFireworks) {
      const timer = setTimeout(() => setShowFireworks(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [showFireworks]);

  async function playQuestion(target: string) {
    setPlaying(true);
    try {
      await playTTS(`哪个是${target}呢`);
    } catch (e) {
      console.error('TTS error:', e);
    }
    setPlaying(false);
  }

  function handleNext() {
    const nextQuestion = generateQuestion();
    setFeedback(null);
    setWrongChar(null);
    setQuestion(nextQuestion);
    setTimeout(() => playQuestion(nextQuestion.target), 300);
  }

  function handleSelect(char: string) {
    if (feedback === 'correct' || playing) return;
    if (char === question.target) {
      setFeedback('correct');
      setPlaying(true);
      setShowFireworks(true);
      playTTS('恭喜你，答对了').then(() => {
        setPlaying(false);
        setTimeout(() => {
          handleNext();
        }, 5000);
      });
    } else {
      setWrongChar(char);
      setPlaying(true);
      playTTS(`答错了，你刚才按的是${char}啊`).then(() => {
        setPlaying(false);
        setWrongChar(null);
      });
    }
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
            disabled={feedback === 'correct' || playing}
          >
            {char}
          </button>
        ))}
      </div>

      <button className="replay-button" onClick={() => playQuestion(question.target)} disabled={playing}>
        {playing ? '播放中...' : '🔊 重新播放'}
      </button>

      {showFireworks && (
        <div className="fireworks">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ['#ff0', '#f0f', '#0ff', '#f00', '#0f0', '#00f'][Math.floor(Math.random() * 6)],
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}