import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <h1>汉字宝宝</h1>
      <p>学习汉字的有趣方式</p>
      <Link to="/quiz" className="start-button">开始答题</Link>
    </div>
  );
}