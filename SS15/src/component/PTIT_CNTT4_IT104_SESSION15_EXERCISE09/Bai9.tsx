import { Component } from "react";

type Task = {
  id: number;
  taskName: string;
  completed: boolean;
};
type InitialState = {
  taskName: string;
  tasks: Task[];
  isEdit: boolean;
  editId: number | null;
};

export default class TodoList extends Component<object, InitialState> {
  constructor(props: object) {
    super(props);
    this.state = {
      taskName: "",
      isEdit: false,
      editId: null,
      tasks: JSON.parse(localStorage.getItem("tasks") || "[]") || [],
    };
  }

  componentDidUpdate(_: object, prevState: InitialState) {
    if (prevState.tasks !== this.state.tasks) {
      localStorage.setItem("tasks", JSON.stringify(this.state.tasks));
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      ...this.state,
      taskName: e.target.value,
    });
  };

  handleSubmit = () => {
    const { taskName, isEdit, editId, tasks } = this.state;

    if (taskName.trim() === "") {
      alert("Tên công việc không được để trống!");
      return;
    }

    if (tasks.some((t) => t.taskName === taskName && t.id !== editId)) {
      alert("Tên công việc đã tồn tại!");
      return;
    }

    if (isEdit) {
      this.setState({
        ...this.state,
        taskName: "",
        editId: null,
        isEdit: false,
        tasks: tasks.map((element) => {
          if (element.id === editId) {
            return { ...element, taskName: taskName };
          } else {
            return element;
          }
        }),
      });
    } else {
      const newObj: Task = {
        id: new Date().getTime(),
        taskName: taskName,
        completed: false,
      };
      this.setState({
        ...this.state,
        tasks: [...tasks, newObj],
        taskName: "",
      });
    }
  };

  handleEdit = (id: number) => {
    let edit = this.state.tasks.find((e) => e.id === id);
    if (edit) {
      this.setState({
        ...this.state,
        taskName: edit.taskName,
        isEdit: true,
        editId: id,
      });
    }
  };

  handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa công việc này?")) {
      this.setState({
        ...this.state,
        tasks: this.state.tasks.filter((e) => e.id !== id),
      });
    }
  };

  toggleComplete = (id: number) => {
    this.setState({
      ...this.state,
      tasks: this.state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ),
    });
  };

  render() {
    const completedCount = this.state.tasks.filter((t) => t.completed).length;

    return (
      <div>
        <h1>DANH SÁCH CÔNG VIỆC</h1>
        <input
          type="text"
          placeholder="Thêm công việc"
          value={this.state.taskName}
          onChange={this.handleChange}
        />
        <button onClick={this.handleSubmit}>
          {this.state.isEdit ? "Cập nhật" : "Thêm"}
        </button>
        <ul>
          {this.state.tasks.map((item) => {
            return (
              <li key={item.id}>
                <input
                  checked={item.completed}
                  type="checkbox"
                  onChange={() => this.toggleComplete(item.id)}
                />
                {item.completed ? (
                  <span style={{ textDecoration: "line-through" }}>
                    {item.taskName}
                  </span>
                ) : (
                  <span>{item.taskName}</span>
                )}
                <button onClick={() => this.handleEdit(item.id)}>Sửa</button>
                <button onClick={() => this.handleDelete(item.id)}>Xóa</button>
              </li>
            );
          })}
        </ul>
        <p>
          Số lượng công việc hoàn thành: {completedCount}/
          {this.state.tasks.length}
        </p>
      </div>
    );
  }
}
