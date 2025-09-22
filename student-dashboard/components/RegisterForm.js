import { Form, Input, Button, Select, DatePicker, Radio, Row, Col, Card } from "antd";
import { useState } from "react";

export default function RegisterForm({ onAdd }) {
  const [form] = Form.useForm();
  const [preview, setPreview] = useState(null);

  const onFinish = (values) => {
    const newStudent = {
      id: Date.now(),
      name: values.name,
      class: values.class,
      extracurricular: Array.isArray(values.extracurricular)
        ? values.extracurricular.join(", ")
        : values.extracurricular,
      birthDate: values.birthDate.format("YYYY-MM-DD"),
    };
    onAdd(newStudent);
    setPreview(newStudent);
    form.resetFields();
  };

  return (
    <Row gutter={16}>
      <Col xs={24} md={12}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please input student name!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="class"
            label="Class"
            rules={[{ required: true, message: "Please select class!" }]}
          >
            <Select>
              <Select.Option value="10 RPL">10 RPL</Select.Option>
              <Select.Option value="10 TKJ">10 TKJ</Select.Option>
              <Select.Option value="10 MM">10 MM</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="extracurricular"
            label="Extracurricular Activity"
            rules={[{ required: true, message: "Please select activity!" }]}
          >
            <Radio.Group>
              <Radio value="Basketball">Basketball</Radio>
              <Radio value="Futsal">Futsal</Radio>
              <Radio value="Music">Music</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="birthDate"
            label="Birth Date"
            rules={[{ required: true, message: "Please pick birth date!" }]}
          >
            <DatePicker />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Register Student
            </Button>
          </Form.Item>
        </Form>
      </Col>

      <Col xs={24} md={12}>
        <Card title="Preview" bordered>
          {preview ? (
            <ul>
              <li><b>Name:</b> {preview.name}</li>
              <li><b>Class:</b> {preview.class}</li>
              <li><b>Extracurricular:</b> {preview.extracurricular}</li>
              <li><b>Birth Date:</b> {preview.birthDate}</li>
            </ul>
          ) : (
            "Fill the form to see preview here."
          )}
        </Card>
      </Col>
    </Row>
  );
}
