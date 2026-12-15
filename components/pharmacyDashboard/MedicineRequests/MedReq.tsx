import { useEffect, useState } from "react";
import Card from "../PharmacyInfo/CardContainer";
import Row from "../PharmacyInfo/pharmacistsTable/Row";
import StatusHolder from "./StatusHolder";
import { getRequests, MedicineRequest } from "@/services/requestMed";
import ReqDetails from "./ReqDetails";
import { useRouter } from "next/router";

const requestsCategory =[
    {text:"كل الطلبات", value:"all"}, 
    {text:"الطلبات المقبولة", value:"accepted"}, 
    {text:"الطلبات الملغاة", value:"ignored"}, 
    {text:"الطلبات الغير مقروءة", value:"unread"}, 
    {text:"الطلبات قيد التنفيذ", value:"pending"}
]


export default function MedicineReq(){
    const [selectedCategory, setSelectedCategory] = useState(requestsCategory[0]);
    const [medicineReqData, setMedicineReqData] = useState<MedicineRequest[]>([])


useEffect(() => {
    let cancelled = false;

    const fetchRequests = async () => {
        try {
            const requests = await getRequests(1, 10);

            console.log("API results:", requests);

            if (!cancelled) {
                setMedicineReqData(requests);
            }
        } catch (error: unknown) {
            if (!cancelled) {
                console.error(
                    error instanceof Error
                        ? error.message
                        : "حدث خطأ غير متوقع",
                );
            }
        }
    };

    void fetchRequests();

    return () => {
        cancelled = true;
    };
}, []);

useEffect(() => {
    console.log("Updated state:", medicineReqData);
}, [medicineReqData]);
    const router = useRouter();
    return(
        <div className="flex flex-col gap-10 mt-13 mb-40">
            
            <p className="font-semibold text-27px">طلبات الدواء</p>
            <Card title="طلبات الأدوية" scrollable>
                <div className="w-full flex flex-col gap-5">
                    <div className="w-full flex flex-row items-center justify-between border border-gray-200 rounded-[14px] p-2">
                        {requestsCategory.map((category, index) => (
                            <p key={index} className={`px-10 p-2 text-inpt font-semibold text-black-400 cursor-pointer ${selectedCategory === category ? "bg-blue-100" : ""}`} onClick={() => setSelectedCategory(category)}>{category.text}</p>    
                        ))}
                    </div>
                    <div className="flex w-full flex-col px-10">
                        <div className="text-black-500 text-inpt">
                            <Row isFirst={true} data={{customerName: "اسم العميل", medicineName: "اسم الدواء", PhoneNum: "رقم التواصل", date: "تاريخ الطلب", quantity: "الكمية", status: "الحالة"}} />

                        </div>
                        {medicineReqData && medicineReqData.map((req) => (
                            <div
                                className="flex border-t border-gray-200 w-full items-center text-inpt"
                                onClick={() => router.push(`/pharmacy-dashboard/medicine-requests/request-details/${req.id}`)}
                            >
                            <Row 
                                key={req.id} 
                                data={
                                    {
                                        customerName: req.user.first_name, 
                                        medicineName: req.medicine_name, 
                                        PhoneNum: req.user.email, 
                                        date: req.created_at, 
                                        quantity: req.desired_quantity, 
                                        status: <StatusHolder status={req.status} />
                                    }} 
                            /></div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    )
}