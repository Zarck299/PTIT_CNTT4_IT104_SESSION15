import { Component } from "react";
import StudentForm from "./Bai10_StudentForm";
import StudentList from "./Bai10_StudentList";

export type Student = {
  id: number;
  name: string;
  age: number;
  grade: string;
};

type State = {
  students: Student[];
};

class Exercise10 extends Component<{}, State> {
  state: State = {
    students: [],
  };

  addStudent = (student: Student) => {
    this.setState((prev) => ({
      students: [...prev.students, { ...student, id: Date.now() }],
    }));
  };

  deleteStudent = (id: number) => {
    this.setState((prev) => ({
      students: prev.students.filter((s) => s.id !== id),
    }));
  };

  updateStudent = (id: number, updated: Student) => {
    this.setState((prev) => ({
      students: prev.students.map((s) => (s.id === id ? updated : s)),
    }));
  };

  render() {
    return (
      <div style={{ padding: "20px" }}>
        <StudentForm onAdd={this.addStudent} />
        <StudentList
          students={this.state.students}
          onDelete={this.deleteStudent}
          onUpdate={this.updateStudent}
        />
      </div>
    );
  }
}

export default Exercise10;
