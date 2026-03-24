import { ORDER_STATUS, PAYMENT_STATUS } from "../constants/order.constants.js";

const ALLOWED_NEXT_STATUS = {
  [ORDER_STATUS.NEW]: [ORDER_STATUS.DA_NHAN],
  [ORDER_STATUS.DA_NHAN]: [ORDER_STATUS.DANG_CHUAN_BI],
  [ORDER_STATUS.DANG_CHUAN_BI]: [ORDER_STATUS.SAN_SANG],
  [ORDER_STATUS.SAN_SANG]: [ORDER_STATUS.HOAN_THANH],
  [ORDER_STATUS.HOAN_THANH]: [],
};

const isValidOrderStatus = (status) =>
  Object.values(ORDER_STATUS).includes(status);

const isValidPaymentStatus = (paymentStatus) =>
  Object.values(PAYMENT_STATUS).includes(paymentStatus);

const canMoveStatus = (fromStatus, toStatus) => {
  if (fromStatus === toStatus) {
    return true;
  }

  return ALLOWED_NEXT_STATUS[fromStatus]?.includes(toStatus);
};

export const buildUpdatedMessage = (status, paymentStatus) => {
  const messageParts = [];
  if (status) {
    messageParts.push(`status -> ${status}`);
  }
  if (paymentStatus) {
    messageParts.push(`paymentStatus -> ${paymentStatus}`);
  }

  return `Cập nhật thành công (${messageParts.join(", ")})`;
};

export const validateStatusChangeInput = (status, paymentStatus) => {
  if (!status && !paymentStatus) {
    return "Cần truyền status hoặc paymentStatus để cập nhật";
  }

  if (status && !isValidOrderStatus(status)) {
    return "status không hợp lệ";
  }

  if (paymentStatus && !isValidPaymentStatus(paymentStatus)) {
    return "paymentStatus không hợp lệ";
  }

  return null;
};

export const validateStatusTransition = (currentStatus, nextStatus) => {
  if (!nextStatus) {
    return null;
  }

  if (!canMoveStatus(currentStatus, nextStatus)) {
    return `Không thể chuyển trạng thái từ ${currentStatus} sang ${nextStatus}`;
  }

  return null;
};

export const buildStatusUpdatePayload = (order, status, paymentStatus) => {
  const payload = {};

  if (status) {
    payload.status = status;
  }

  if (
    status === ORDER_STATUS.DA_NHAN &&
    order.status !== ORDER_STATUS.DA_NHAN
  ) {
    const now = new Date();
    payload.confirmedAt = order.confirmedAt || now;
    payload.printedKitchenBillAt = order.printedKitchenBillAt || now;
    payload.printedCustomerBillAt = order.printedCustomerBillAt || now;
  }

  if (!paymentStatus) {
    return { payload };
  }

  if (
    order.paymentStatus === PAYMENT_STATUS.PAID &&
    paymentStatus === PAYMENT_STATUS.UNPAID
  ) {
    return {
      error: "Không thể chuyển paymentStatus từ PAID về UNPAID",
    };
  }

  payload.paymentStatus = paymentStatus;

  if (
    paymentStatus === PAYMENT_STATUS.PAID &&
    order.paymentStatus !== PAYMENT_STATUS.PAID
  ) {
    payload.paidAt = new Date();
  }

  return { payload };
};
