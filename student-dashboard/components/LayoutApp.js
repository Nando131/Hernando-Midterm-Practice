import { Layout, Menu, Breadcrumb, Card, Typography } from "antd";
import Link from "next/link";
import { useRouter } from "next/router";

const { Header, Content, Footer, Sider } = Layout;
const { Title, Paragraph } = Typography;

export default function LayoutApp({ children }) {
  const router = useRouter();

  const items = [
    { key: "/", label: <Link href="/">🏠 Dashboard</Link> },
    { key: "/students", label: <Link href="/students">👨‍🎓 Student List</Link> },
    { key: "/register", label: <Link href="/register">📝 Register</Link> },
  ];

  const breadcrumbItems = [
    {
      title: <Link href="/">🏠 Home</Link>,
    },
  ];

  if (router.pathname !== "/") {
    breadcrumbItems.push({
      title: router.pathname.replace("/", "").toUpperCase(),
    });
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          color: "white",
          fontSize: 20,
          background: "linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        🎓 Student Management Dashboard
      </Header>

      <Layout>
        <Sider width={200}>
          <Menu
            mode="inline"
            selectedKeys={[router.pathname]}
            style={{ height: "100%", borderRight: 0 }}
            items={items}
          />
        </Sider>

        <Layout style={{ padding: "0 24px 24px" }}>
          <Breadcrumb style={{ margin: "16px 0" }} items={breadcrumbItems} />

          <Content
            style={{
              padding: 24,
              margin: 0,
              background: "#fff",
              minHeight: 280,
              borderRadius: 10,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            {children || (
              <Card style={{ textAlign: "center", borderRadius: 12 }}>
                <Title level={3}>👋 Selamat Datang!</Title>
                <Paragraph>
                  Ini adalah <b>Student Management Dashboard</b>.  
                  Silakan pilih menu di samping untuk mulai 🚀
                </Paragraph>
              </Card>
            )}
          </Content>

          <Footer style={{ textAlign: "center" }}>
            © {new Date().getFullYear()} Student Dashboard 🚀
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}
