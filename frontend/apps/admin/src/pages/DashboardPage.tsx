import React, { useState } from 'react';
import { Layout, theme } from 'antd';
import SidebarMenu from '../components/sidebar/SidebarMenu';
import SidebarHeader from '../components/sidebar/SidebarHeader';
import SidebarContent from '../components/sidebar/SidebarContent';

const { Content } = Layout;

const DashboardPage: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedKey, setSelectedKey] = useState('dashboard');

  const {
    token: { colorBgContainer, borderRadiusLG, colorBorderSecondary },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <SidebarMenu
        collapsed={collapsed}
        selectedKey={selectedKey}
        onSelect={setSelectedKey}
      />

      <Layout>
        <SidebarHeader
          collapsed={collapsed}
          colorBgContainer={colorBgContainer}
          colorBorderSecondary={colorBorderSecondary}
          setCollapsed={setCollapsed}
        />

        <Content style={{ margin: 16 }}>
          <SidebarContent
            selectedKey={selectedKey}
            colorBgContainer={colorBgContainer}
            borderRadiusLG={borderRadiusLG}
          />
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardPage;
