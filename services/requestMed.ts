import api from "@/lib/api";
import axios from "axios";

export type Request = {
    medicine_name: string;
    patient_age: number | undefined;
    image?: File | null;
    region_id?: number;
    sub_regions_id?: number;
    pharmacy_id?: number;
    dosage_form?:string;
    strength?:string;
    quantity?:number;
    notes?:string;
};

export const requestMed = async (request: Request) => {
    console.log(request)
    const formData = new FormData();

    Object.entries(request).forEach(([key, value]) => {
        if (value === undefined || value === null) return;

        formData.append(
            key,
            value instanceof File ? value : String(value),
        );
    });

    try {
        const response = await api.post("/medicine-requests", formData);
        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error("Medication request failed:", {
                status: error.response?.status,
                validation: error.response?.data,
            });
            throw new Error(
                error.response?.data?.message ??
                    "حدث خطأ أثناء إرسال الطلب",
            );
        }
        throw new Error("حدث خطأ غير متوقع");
    }
};

export type MedicineRequest = {
    id: number;
    medicine_name: string;
    patient_age: number | null;
    address_details: string | null;
    attachments: unknown[];
    created_at: string;
    description: string | null;
    desired_quantity: number;
    dosage_form: string | null;
    strength: string | null;
    pharmacy_id: number | null;
    sub_region_id: number | null;
    status: string;
    pharmacy: {
        id: number | null;
        name: string | null;
    };
    user: {
        id: number;
        first_name: string;
        email: string;
    };
};
export type medicineRequestStatus =
  | "pending"
  | "available"
  | "unavailable"
  | "canProvideAlternative"
  | "Ignore"
  | undefined;

type ApiErrorResponse = {
    message?: string;
};

type MedicineRequestsResponse =
    | MedicineRequest[]
    | { data: MedicineRequest[] };
    
export const getRequests = async (
    page: number = 1,
    perPage: number = 10,
): Promise<MedicineRequest[]> => {
    if (!Number.isInteger(page) || page < 1) {
        throw new Error("Page must be a positive integer");
    }

    if (!Number.isInteger(perPage) || perPage < 1) {
        throw new Error("Page size must be a positive integer");
    }

    try {
        const response = await api.get<MedicineRequestsResponse>(
            "/pharmacy/medicine-requests",
            {
                params: {
                    page,
                    per_page: perPage,
                },
            },
        );

        const requests = Array.isArray(response.data)
            ? response.data
            : response.data.data;

        if (!Array.isArray(requests)) {
            throw new Error("صيغة بيانات الطلبات غير صحيحة");
        }

        return requests;
    } catch (error: unknown) {
        if (axios.isAxiosError<ApiErrorResponse>(error)) {
            throw new Error(
                error.response?.data?.message ??
                    "حدث خطأ أثناء تحميل الطلبات",
            );
        }

        throw new Error("حدث خطأ غير متوقع");
    }
};