import { useParams, useNavigate } from "react-router-dom";
import { tasks } from "../Bai3/Tasks";

export function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <h2>Công việc không tồn tại!</h2>;
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  );
}
