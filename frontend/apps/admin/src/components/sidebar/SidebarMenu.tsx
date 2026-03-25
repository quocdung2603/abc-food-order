import React from 'react';
import {
  AppstoreOutlined,
  DashboardOutlined,
  OrderedListOutlined,
  TagsOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Layout, Menu, type MenuProps } from 'antd';

const { Sider } = Layout;

type SidebarProps = {
  collapsed: boolean;
  selectedKey: string;
  onSelect: (key: string) => void;
};

const menuItems: MenuProps['items'] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'foods',
    icon: <AppstoreOutlined />,
    label: 'Mon an',
  },
  {
    key: 'food-types',
    icon: <TagsOutlined />,
    label: 'Loai mon',
  },
  {
    key: 'orders',
    icon: <OrderedListOutlined />,
    label: 'Don hang',
  },
  {
    key: 'users',
    icon: <TeamOutlined />,
    label: 'Nguoi dung',
  },
];

const SidebarMenu: React.FC<SidebarProps> = ({
  collapsed,
  selectedKey,
  onSelect,
}) => {
  return (
    <Sider trigger={null} collapsible collapsed={collapsed} width={240}>
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          paddingInline: collapsed ? 0 : 20,
          color: '#fff',
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: 0.3,
        }}
      >
        {collapsed ? 'AFO' : 'ABC Food Admin'}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={menuItems}
        onClick={({ key }) => onSelect(String(key))}
      />
    </Sider>
  );
};

export default SidebarMenu;
