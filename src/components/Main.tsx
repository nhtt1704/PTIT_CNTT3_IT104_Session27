import { Link } from "react-router-dom";

export function Main() {
  return (
    <div>
      <nav>
        <Link to="/home">Bài 1</Link> <br />
        <Link to="/products">Bài 2</Link> <br />
        <Link to="/taskList">Bài 3</Link><br />
        <Link to="/products-search">Bài 4</Link><br />
        <Link to="/blog/posts">Bài 5</Link><br />
        <Link to="/">Bài 6</Link><br />
        <Link to="/">Bài 7</Link><br />
      </nav>
    </div>
  );
}