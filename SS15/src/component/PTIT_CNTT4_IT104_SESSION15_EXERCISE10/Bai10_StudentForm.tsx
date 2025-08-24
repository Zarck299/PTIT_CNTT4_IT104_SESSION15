import React, { useState } from "react";
import { Student } from "./Bai10";

type Props = {
  onAdd: (student: Student) => void;
};

function StudentForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(0);
  const [grade, setGrade] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !grade) return;
    onAdd({ id: 0, name, age, grade });
    setName("");
    setAge(0);
    setGrade("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Tên sinh viên"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Tuổi"
        value={age || ""}
        onChange={(e) => setAge(Number(e.target.value))}
      />
      <input
        type="text"
        placeholder="Lớp"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button type="submit">Thêm</button>
    </form>
  );
}

export default StudentForm;
