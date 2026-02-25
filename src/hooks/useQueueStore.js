"use client";
import { useReducer, useCallback } from "react";
import { INITIAL_QUEUE, INITIAL_STAFF } from "@/lib/constants";

const initialState = {
  queue: INITIAL_QUEUE,
  staff: INITIAL_STAFF,
  history: [],
  stats: { customers: 66, avgWait: 8, inQueue: 7, staffActive: 3 },
};

function reducer(state, action) {
  switch (action.type) {
    case "ASSIGN_CUSTOMER": {
      const { customerId, staffId } = action;
      return {
        ...state,
        queue: state.queue.map((c) =>
          c.id === customerId ? { ...c, assignedTo: staffId } : c
        ),
        staff: state.staff.map((s) =>
          s.id === staffId ? { ...s, status: "SERVING", serving: customerId } : s
        ),
        history: [
          ...state.history.slice(-19),
          { type: "ASSIGN_CUSTOMER", prev: { queue: state.queue, staff: state.staff } },
        ],
      };
    }
    case "UNASSIGN_CUSTOMER": {
      const { customerId } = action;
      return {
        ...state,
        queue: state.queue.map((c) =>
          c.id === customerId ? { ...c, assignedTo: null } : c
        ),
        staff: state.staff.map((s) =>
          s.serving === customerId ? { ...s, status: "AVAILABLE", serving: null } : s
        ),
      };
    }
    case "COMPLETE_SERVICE": {
      const { customerId } = action;
      return {
        ...state,
        queue: state.queue.filter((c) => c.id !== customerId),
        staff: state.staff.map((s) =>
          s.serving === customerId ? { ...s, status: "AVAILABLE", serving: null } : s
        ),
        stats: {
          ...state.stats,
          customers: state.stats.customers + 1,
          inQueue: Math.max(0, state.stats.inQueue - 1),
        },
      };
    }
    case "ADD_CUSTOMER": {
      const newCustomer = { ...action.customer, id: `q${Date.now()}`, assignedTo: null };
      return {
        ...state,
        queue: [...state.queue, newCustomer],
        stats: { ...state.stats, inQueue: state.stats.inQueue + 1 },
      };
    }
    case "UNDO": {
      if (!state.history.length) return state;
      const last = state.history[state.history.length - 1];
      return {
        ...state,
        ...last.prev,
        history: state.history.slice(0, -1),
      };
    }
    default:
      return state;
  }
}

export function useQueueStore() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const assignCustomer = useCallback(
    (customerId, staffId) => dispatch({ type: "ASSIGN_CUSTOMER", customerId, staffId }),
    []
  );
  const unassignCustomer = useCallback(
    (customerId) => dispatch({ type: "UNASSIGN_CUSTOMER", customerId }),
    []
  );
  const completeService = useCallback(
    (customerId) => dispatch({ type: "COMPLETE_SERVICE", customerId }),
    []
  );
  const addCustomer = useCallback(
    (customer) => dispatch({ type: "ADD_CUSTOMER", customer }),
    []
  );
  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);

  return { ...state, assignCustomer, unassignCustomer, completeService, addCustomer, undo };
}
