import React, { useEffect, useState } from "react";
import { Card, Col, Row, Statistic, Table, Tag } from "antd";
import { Bar } from "@ant-design/charts";

const Dashboard = () => {
  const [stats, setStats] = useState({ open: 0, inProgress: 0, resolved: 0, closed: 0 });
  const [recentTickets, setRecentTickets] = useState([]);

  useEffect(() => {
    // Giả lập gọi API
    setStats({ open: 8, inProgress: 12, resolved: 45, closed: 234 });
    setRecentTickets([
      { id: "#TK001", title: "Máy tính không khởi động", creator: "Nguyễn Văn A", priority: "High", status: "Mở", assignee: "Trần Hùng", date: "24/06/2025" },
      { id: "#TK002", title: "Không thể truy cập email", creator: "Lê Thị B", priority: "Medium", status: "Đang xử lý", assignee: "Mai Linh", date: "23/06/2025" },
      { id: "#TK003", title: "Yêu cầu cài phần mềm", creator: "Phạm Văn C", priority: "Low", status: "Đã giải quyết", assignee: "Bảo Ngọc", date: "22/06/2025" }
    ]);
  }, []);

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Tiêu đề", dataIndex: "title" },
    { title: "Người tạo", dataIndex: "creator" },
    { title: "Độ ưu tiên", dataIndex: "priority", render: (p) => <Tag color={p === "High" ? "red" : p === "Medium" ? "gold" : "green"}>{p.toUpperCase()}</Tag> },
    { title: "Trạng thái", dataIndex: "status", render: (s) => <Tag color={s === "Mở" ? "red" : s === "Đang xử lý" ? "orange" : "green"}>{s}</Tag> },
    { title: "Phân công", dataIndex: "assignee" },
    { title: "Ngày tạo", dataIndex: "date" }
  ];

  const config = {
    data: [
      { type: "Mở", value: stats.open },
      { type: "Đang xử lý", value: stats.inProgress },
      { type: "Đã giải quyết", value: stats.resolved },
      { type: "Đã đóng", value: stats.closed }
    ],
    xField: "value",
    yField: "type",
    seriesField: "type",
    legend: false,
    height: 200
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="Tickets Mở" value={stats.open} valueStyle={{ color: "#cf1322" }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Đang xử lý" value={stats.inProgress} valueStyle={{ color: "#d4b106" }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Đã giải quyết" value={stats.resolved} valueStyle={{ color: "#3f8600" }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Đã đóng" value={stats.closed} /></Card></Col>
      </Row>
      <Row style={{ marginTop: 24 }}>
        <Col span={12}><Card title="Biểu đồ trạng thái theo tuần"><Bar {...config} /></Card></Col>
        <Col span={12}><Card title="Tickets gần đây"><Table dataSource={recentTickets} columns={columns} rowKey="id" pagination={false} /></Card></Col>
      </Row>
    </div>
  );
};

export default Dashboard;
