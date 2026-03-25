export interface FoodList {
  foodId: string,
  quantity: number,
  unitPriceAtOrder: number;
  note?: string;
};

export const ORDER_STATUS = {
  NEW: "NEW",
  DA_NHAN: "DA_NHAN",
  DANG_CHUAN_BI: "DANG_CHUAN_BI",
  SAN_SANG: "SAN_SANG",
  HOAN_THANH: "HOAN_THANH",
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];

export const PAYMENT_STATUS = {
  UNPAID: "UNPAID",
  PAID: "PAID",
} as const;

export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];

export interface Order {
  _id: string,
  customerName: string,
  status: OrderStatus,
  totalAmount: number,
  paymentStatus: PaymentStatus,
  paitAt: string,
  confirmAt: string,
  printedKitchenBillAt: string,
  printedCustomerBillAt: string,
  foodList: FoodList[]
}