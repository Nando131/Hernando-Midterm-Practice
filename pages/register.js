import { useState } from "react";
import LayoutApp from "../student-dashboard/components/LayoutApp";
import RegisterForm from "../student-dashboard/components/RegisterForm";

export default function Register() {
  const [students, setStudents] = useState([]);

  const handleAdd = (student) => {
    setStudents([...students, student]);
  };

  return (
    <LayoutApp>
      <h2>Register New Student</h2>
      <RegisterForm onAdd={handleAdd} />
    </LayoutApp>
  );
}
