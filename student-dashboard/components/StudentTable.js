import { Table } from "antd";
import { useState } from "react";

export default function StudentTable({ data }) {
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const columns = [
    { title: "Full Name", dataIndex: "name", key: "name" },
    { title: "Class", dataIndex: "class", key: "class" },
    { title: "Extracurricular", dataIndex: "extracurricular", key: "extracurricular" },
    { title: "Birth Date", dataIndex: "birthDate", key: "birthDate" },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      pagination={pagination}
      onChange={(pag) => setPagination(pag)}
      rowKey="id"
    />
  );
}
