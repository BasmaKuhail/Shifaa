"use client";

import {
  getRequests,
  MedicineRequest,
  medicineRequestStatus,
} from "@/services/requestMed";
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

type MedicineRequestsContextType = {
  requests: MedicineRequest[];
  loading: boolean;
  error: string | null;
  statusFilter: medicineRequestStatus;
  setStatusFilter: (status: medicineRequestStatus) => void;
  refreshRequests: () => Promise<void>;
  getRequestById: (id: number) => MedicineRequest | undefined;
  removeRequest: (id: number) => void;
  updateRequestStatus: (
    id: number,
    newStatus: Exclude<medicineRequestStatus, undefined>,
  ) => void;
};

const defaultContextValue: MedicineRequestsContextType = {
  requests: [],
  loading: true,
  error: null,
  statusFilter: "pending",
  setStatusFilter: () => {},
  refreshRequests: async () => {},
  getRequestById: () => undefined,
  removeRequest: () => {},
  updateRequestStatus: () => {},
};

export const MedicineRequestContext =
  createContext<MedicineRequestsContextType>(defaultContextValue);

type MedicineRequestProviderProps = {
  children: ReactNode;
};

export const MedicineRequestProvider = ({
  children,
}: MedicineRequestProviderProps) => {
  const [requests, setRequests] = useState<MedicineRequest[]>([]);
  const [statusFilter, setStatusFilterState] =
    useState<medicineRequestStatus>("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getRequests();
      setRequests(result);
    } catch (error: unknown) {
      console.error("Failed to load medicine requests:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "حدث خطأ أثناء تحميل الطلبات";

      setError(errorMessage);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  const setStatusFilter = useCallback(
    (status: medicineRequestStatus) => {
      setStatusFilterState(status);
    },
    [],
  );

  const removeRequest = useCallback((id: number) => {
    setRequests((currentRequests) =>
      currentRequests.filter((request) => request.id !== id),
    );
  }, []);

  const updateRequestStatus = useCallback(
    (id: number, newStatus: Exclude<medicineRequestStatus, undefined>) => {
      setRequests((currentRequests) =>
        currentRequests.map((request) =>
          request.id === id
            ? ({ ...request, status: newStatus } satisfies MedicineRequest)
            : request,
        ),
      );
    },
    [],
  );

  const getRequestById = useCallback(
    (id: number) => {
      return requests.find((request) => Number(request.id) === id);
    },
    [requests],
  );

  useEffect(() => {
    void refreshRequests();
  }, [refreshRequests]);

  const value = useMemo<MedicineRequestsContextType>(
    () => ({
      requests,
      loading,
      error,
      statusFilter,
      setStatusFilter,
      refreshRequests,
      getRequestById,
      removeRequest,
      updateRequestStatus,
    }),
    [
      requests,
      loading,
      error,
      statusFilter,
      setStatusFilter,
      refreshRequests,
      getRequestById,
      removeRequest,
      updateRequestStatus,
    ],
  );

  return (
    <MedicineRequestContext.Provider value={value}>
      {children}
    </MedicineRequestContext.Provider>
  );
};