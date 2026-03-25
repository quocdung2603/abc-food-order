import React from 'react';
import { Typography } from 'antd';
import FoodPage from '../../pages/FoodPage';
import FoodTypePage from '../../pages/FoodTypePage';
import OrderPage from "../../pages/OrderPage"
import DashboardOverview from "../../pages/DashboardOverview"

const { Title, Text } = Typography;

type SidebarContentProps = {
  selectedKey: string;
  colorBgContainer: string;
  borderRadiusLG: number;
};

const UserPage = () => (
  <>
    <Title level={4} style={{ marginTop: 0 }}>
      Quan ly nguoi dung
    </Title>
    <Text type="secondary">Noi dung trang nguoi dung se duoc cap nhat.</Text>
  </>
);

const SidebarContent: React.FC<SidebarContentProps> = ({
  selectedKey,
  colorBgContainer,
  borderRadiusLG,
}) => {
  const renderContent = () => {
    switch (selectedKey) {
      case 'foods':
        return <FoodPage />;
      case 'food-types':
        return <FoodTypePage />;
      case 'orders':
        return <OrderPage />;
      case 'dashboard':
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 96px)',
        background: colorBgContainer,
        borderRadius: borderRadiusLG,
        padding: 24,
      }}
    >
      {renderContent()}
    </div>
  );
};

export default SidebarContent;
