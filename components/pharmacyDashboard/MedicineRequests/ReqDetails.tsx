import { MedicineRequestContext } from "@/contexts/MedREquests";
import { MedicineRequest } from "@/services/requestMed";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import Card from "../PharmacyInfo/CardContainer";
import Columen from "@/components/adminDashboard/requests/columen";
import { getDosageFormImage } from "@/config/medicationFormImages";

export default function ReqDetails() {
    const [request, setRequest] = useState<MedicineRequest | null>(null);

    const router = useRouter()

    const { getRequestById , loading, error } = useContext(MedicineRequestContext)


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

    const DosageIcon = request ? getDosageFormImage(request.dosage_form) : null;
    return (
        <Card title="تفاصيل الطلب" scrollable>
            <div className="bg-blue-1000 text-white px-3 py-4 font-[500] text-21px rounded-t-[10px] border-b border-black-200">تفاصيل الطلب</div>

                {loading && <p>جاري تحميل التفاصيل...</p>}
                {error && <p className="text-red-500">{error}</p>}
                {!loading && !error && request === null && (
                    <p className="text-red-500">لم يتم العثور على تفاصيل الطلب.</p>
                )}
                {request && (
                    <div className="flex flex-row gap-2 border border-black-200  pl-3 rounded-b-[10px] mb-10">
                        <div className="flex flex-col  w-[60%] border-l border-black-200 rounded-b-[10px]">
                            <Columen c1="اسم المريض" c2={""} fill />
                            <Columen c1="رقم الهاتف" c2={""} fill/>
                            <Columen c1="تاريخ الطلب" c2={new Date(request.created_at).toLocaleDateString()} fill/>
                            <Columen c1="اسم الدواء" c2={request.medicine_name} fill/>
                            <Columen c1="شكل الجرعة" c2={request.dosage_form} fill/>
                            <Columen c1="الكمية" c2={""} fill last/>

                        </div>
                        <div className="flex flex-col gap-2 bg-blue-100 rounded-[10px] m-3 p-6 w-[30%]">
                            <div className="flex flex-row items-center gap-4">
                                {DosageIcon && <DosageIcon className="w-25 h-25 rounded-full" />}
                                <div className="flex flex-col gap-2">
                                    <p className="font-[500] text-sm">معلومات الدواء</p>
                                    <p className="font-[500] text-21px">{request.medicine_name}</p>
                                    <p className="bg-blue-80 p-2 rounded-[10px] text-12px">{request.dosage_form}</p>
                                    <p>{request.strength}</p>
                                </div>
                            </div>
                            <div className=""/>
                            <div className="flex flex-col gap-2">
                                <p className="text-sm font-[500]">ملاحظات الزبون</p>
                                <div className="border border-blue-1000 rounded-[10px] p-2">
                                    <p className="text-sm">احتاجه في اسرع وقت ممكن</p>
                                </div>
                                
                            </div>
                        </div>
                    </div>



            )}
            
                       <div className="bg-blue-1000 text-white px-3 py-4 font-[500] text-21px rounded-t-[10px] border-b border-black-200">التفاعل مع الطلب</div>

        </Card>
    );
}