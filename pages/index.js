import { Typography, Divider, Button } from "antd";
import LayoutApp from "../student-dashboard/components/LayoutApp";

const { Title, Paragraph } = Typography;

export default function Dashboard() {
  return (
    <LayoutApp>
      <Title level={2}>Welcome to the Student Management Dashboard</Title>
      <Paragraph>
        Manage students effectively using the navigation menu.
      </Paragraph>
      <Divider />
      <Button type="primary" href="/students" style={{ marginRight: 10 }}>
        View Students
      </Button>
      <Button type="dashed" href="/register">
        Register New Student
      </Button>
    </LayoutApp>
  );
}
