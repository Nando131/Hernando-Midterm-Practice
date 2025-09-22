import { useState } from "react";
import LayoutApp from "../student-dashboard/components/LayoutApp";
import StudentTable from "../student-dashboard/components/StudentTable";

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "Hernando", class: "10 RPL", extracurricular: "Basketball", birthDate: "2010-02-23" },
    { id: 2, name: "Andi", class: "10 TKJ", extracurricular: "Futsal", birthDate: "2010-04-15" },
  ]);

  return (
    <LayoutApp>
      <h2>Student List</h2>
      <StudentTable data={students} />
    </LayoutApp>
  );
}
