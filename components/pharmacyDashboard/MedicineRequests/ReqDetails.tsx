import { MedicineRequestContext } from "@/contexts/MedREquests";
import { MedicineRequest } from "@/services/requestMed";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";

export default function ReqDetails() {
    const [request, setRequest] = useState<MedicineRequest | null>(null);

    const router = useRouter()

    const { requests, getRequestById , loading, error } = useContext(MedicineRequestContext)

    useEffect(() => {
        if (!router.isReady) {
            return;
        }
    
        const { id } = router.query;
    
        if (typeof id !== "string") {
            console.error("Invalid pharmacy ID:", id);
            return;
        }
    
        const RequestId = Number(id);
    
        if (!Number.isInteger(RequestId) || RequestId <= 0) {
            console.error("Invalid pharmacy ID number:", RequestId);
            return;
        }
        try {
            console.log("Fetching request details for ID:", RequestId);
        const fetchedRequest = getRequestById(RequestId);
            if (fetchedRequest) {
                setRequest(fetchedRequest);
            } else {
                console.error("Request not found for ID:", RequestId);
            }

        } catch (error) {
            console.error("Error fetching request details:", error);
        }

    }, [router.isReady, router.query.id]);

    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <p className="font-semibold text-27px">تفاصيل الطلب</p>
                {loading && <p>جاري تحميل التفاصيل...</p>}
                {error && <p className="text-red-500">{error}</p>}
                {!loading && !error && request === null && (
                    <p className="text-red-500">لم يتم العثور على تفاصيل الطلب.</p>
                )}
                {request && (
                <div className="flex flex-col gap-2">
                    <p><span className="font-semibold">اسم الدواء:</span> {request.medicine_name}</p>
                    <p><span className="font-semibold">الجرعة:</span> {request.strength || "غير محدد"}</p>
                    <p><span className="font-semibold">شكل الدواء:</span> {request.dosage_form || "غير محدد"}</p>
                    <p><span className="font-semibold">الكمية المطلوبة:</span> {request.desired_quantity}</p>
                    <p><span className="font-semibold">العمر:</span> {request.patient_age || "غير محدد"}</p>
                    <p><span className="font-semibold">تفاصيل العنوان:</span> {request.address_details || "غير محدد"}</p>
                    <p><span className="font-semibold">الوصف:</span> {request.description || "غير محدد"}</p>
                    <p><span className="font-semibold">تاريخ الطلب:</span> {new Date(request.created_at).toLocaleDateString()}</p>
                    <p><span className="font-semibold">الحالة:</span> {request.status}</p>
                </div>)}
            </div>
           
        </div>
    );
}