import React, { useState } from "react";
import { Student } from "./Bai10";

type Props = {
  students: Student[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, updated: Student) => void;
};

function StudentList({ students, onDelete, onUpdate }: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState<number>(0);
  const [editGrade, setEditGrade] = useState("");

  const startEdit = (student: Student) => {
    setEditingId(student.id);
    setEditName(student.name);
    setEditAge(student.age);
    setEditGrade(student.grade);
  };

  const saveEdit = (id: number) => {
    onUpdate(id, { id, name: editName, age: editAge, grade: editGrade });
    setEditingId(null);
  };

  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>
          {editingId === s.id ? (
            <>
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <input
                type="number"
                value={editAge}
                onChange={(e) => setEditAge(Number(e.target.value))}
              />
              <input
                value={editGrade}
                onChange={(e) => setEditGrade(e.target.value)}
              />
              <button onClick={() => saveEdit(s.id)}>Lưu</button>
              <button onClick={() => setEditingId(null)}>Hủy</button>
            </>
          ) : (
            <>
              {s.name} - {s.age} tuổi - Lớp {s.grade}
              <button onClick={() => startEdit(s)}>Sửa</button>
              <button onClick={() => onDelete(s.id)}>Xóa</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;