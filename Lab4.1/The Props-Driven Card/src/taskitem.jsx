
const TaskItem = (props) => {
  return (
    <div style = {{ border: '1px solid white ', padding: '50px' }} >
      <h3> Task: {props.info.name} </h3>
      <p> Priority: {props.info.priority} </p>
    </div>
  );
};

export default TaskItem