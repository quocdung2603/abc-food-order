import { Avatar, Badge, Button, Layout, Space, Typography } from 'antd';
import {
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons';

interface sidebarHeaderProps {
  colorBgContainer: any;
  colorBorderSecondary: any;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const { Header } = Layout;
const { Title, Text } = Typography;

const SidebarHeader: React.FC<sidebarHeaderProps> = ({
  colorBgContainer,
  collapsed,
  colorBorderSecondary,
  setCollapsed,
}) => {
  return (
    <Header
      style={{
        paddingInline: 16,
        height: 64,
        background: colorBgContainer,
        borderBottom: `1px solid ${colorBorderSecondary}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Space size={8}>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            fontSize: 16,
            width: 40,
            height: 40,
          }}
        />

        <Title level={5} style={{ margin: 0 }}>
          Quan tri he thong
        </Title>
      </Space>

      <Space size={12}>
        <Badge dot>
          <Button type="text" shape="circle" icon={<BellOutlined />} />
        </Badge>
        <Space size={8}>
          <Avatar size="small" icon={<UserOutlined />} />
          <Text strong>Admin</Text>
        </Space>
      </Space>
    </Header>
  );
};

export default SidebarHeader;
