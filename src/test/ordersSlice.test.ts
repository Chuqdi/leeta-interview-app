import ordersReducer, {
    clearOrders,
    setActiveFilter,
    setFilteredOrders,
    setOrders,
    updateOrder,
} from "@/src/store/slices/ordersSlice";
import { IOrder } from "@/src/types";

const mockOrder: IOrder = {
  id: "1",
  customerName: "John Doe",
  phone: "08012345678",
  quantity: "12.5kg",
  amount: 5000,
  status: "pending",
  createdAt: "2026-03-20T10:00:00Z",
};

const mockOrder2: IOrder = {
  id: "2",
  customerName: "Jane Smith",
  phone: "08098765432",
  quantity: "5kg",
  amount: 2000,
  status: "accepted",
  createdAt: "2026-03-21T09:00:00Z",
};

const initialState = {
  orders: [],
  filteredOrders: [],
  activeFilter: null,
};

describe("ordersSlice", () => {
  it("returns the initial state", () => {
    expect(ordersReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  describe("setOrders", () => {
    it("sets orders in state", () => {
      const state = ordersReducer(
        initialState,
        setOrders([mockOrder, mockOrder2]),
      );
      expect(state.orders).toHaveLength(2);
      expect(state.orders[0].id).toBe("1");
    });
  });

  describe("setFilteredOrders", () => {
    it("sets filteredOrders in state", () => {
      const state = ordersReducer(initialState, setFilteredOrders([mockOrder]));
      expect(state.filteredOrders).toHaveLength(1);
      expect(state.filteredOrders[0].status).toBe("pending");
    });
  });

  describe("setActiveFilter", () => {
    it("sets the active filter", () => {
      const state = ordersReducer(initialState, setActiveFilter("pending"));
      expect(state.activeFilter).toBe("pending");
    });

    it("clears the active filter when null is passed", () => {
      const populated = { ...initialState, activeFilter: "pending" };
      const state = ordersReducer(populated, setActiveFilter(null));
      expect(state.activeFilter).toBeNull();
    });
  });

  describe("updateOrder", () => {
    it("updates a matching order in orders array", () => {
      const populated = { ...initialState, orders: [mockOrder, mockOrder2] };
      const updated = { ...mockOrder, status: "accepted" as const };
      const state = ordersReducer(populated, updateOrder(updated));
      expect(state.orders[0].status).toBe("accepted");
      expect(state.orders[1].status).toBe("accepted"); // unchanged
    });

    it("updates a matching order in filteredOrders array", () => {
      const populated = { ...initialState, filteredOrders: [mockOrder] };
      const updated = { ...mockOrder, status: "completed" as const };
      const state = ordersReducer(populated, updateOrder(updated));
      expect(state.filteredOrders[0].status).toBe("completed");
    });

    it("does not mutate state if order id is not found", () => {
      const populated = { ...initialState, orders: [mockOrder] };
      const ghost = { ...mockOrder2, status: "completed" as const };
      const state = ordersReducer(populated, updateOrder(ghost));
      expect(state.orders[0].status).toBe("pending"); // unchanged
    });
  });

  describe("clearOrders", () => {
    it("resets all order state", () => {
      const populated = {
        orders: [mockOrder],
        filteredOrders: [mockOrder],
        activeFilter: "pending",
      };
      const state = ordersReducer(populated, clearOrders());
      expect(state).toEqual(initialState);
    });
  });
});
