import { Toast } from "react-native-toast-notifications";
import api, { ApiError } from "../config/axiosInstance";
import { IFilterResponse, IOrder, IOrderStatus } from "../types";

export const getOrders = async (
  setErrorMessage?: React.Dispatch<React.SetStateAction<string>>,
): Promise<IOrder[] | undefined> => {
  try {
    const { data } = await api.get("orders");
    return data;
  } catch (err) {
    const error = err as ApiError;
    setErrorMessage && setErrorMessage(error.message);
    Toast.show(error.message);
  }
};

export const getFilteredOrders = async (
  filters: Partial<Record<keyof IOrder, string>>,
): Promise<IFilterResponse | undefined> => {
  try {
    const { data } = await api.get("/orders/filter", { params: filters });
    return data;
  } catch (err) {
    const error = err as ApiError;
    Toast.show(error.message);
  }
};

export const markOrderAsDelivered = async (
  id: string,
): Promise<IOrder | undefined> => {
  try {
    const { data } = await api.patch(`/orders/${id}/deliver`);
    Toast.show("Order marked as delivered.");
    return data;
  } catch (err) {
    const error = err as ApiError;
    Toast.show(error.message);
  }
};

export const updateOrderStatus = async (
  id: string,
  status: IOrderStatus,
): Promise<IOrder | undefined> => {
  try {
    const { data } = await api.patch(`/orders/${id}/status`, { status });

    const messages: Record<IOrderStatus, string> = {
      accepted: "Order accepted successfully.",
      completed: "Order marked as delivered.",
      pending: "Order set to pending.",
    };

    Toast.show(messages[status]);
    return data;
  } catch (err) {
    const error = err as ApiError;
    Toast.show(error.message);
  }
};
