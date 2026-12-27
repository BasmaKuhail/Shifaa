import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
import Card from "../PharmacyInfo/CardContainer";
import Row from "../PharmacyInfo/pharmacistsTable/Row";
import StatusHolder from "./StatusHolder";
import { getRequests, MedicineRequest } from "@/services/requestMed";
import ReqDetails from "./ReqDetails";
import { useRouter } from "next/router";

const requestsCategory =[
    {text:"dashboard.allRequests", value:"all"}, 
    {text:"dashboard.acceptedRequests", value:"accepted"}, 
    {text:"dashboard.cancelledRequests", value:"ignored"}, 
    {text:"dashboard.unreadRequests", value:"unread"}, 
    {text:"dashboard.requestsInProgress", value:"pending"}
]


export default function MedicineReq(){
  const { t } = useTranslation("common");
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
                        : "Unexpected error while loading requests",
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
            
            <p className="font-semibold text-27px">{t("dashboard.medicineRequests")}</p>
            <Card title={t("dashboard.medicineRequests2")} scrollable>
                <div className="w-full flex flex-col gap-5">
                    <div className="w-full flex flex-row items-center justify-between border border-gray-200 rounded-[14px] p-2">
                        {requestsCategory.map((category, index) => (
                            <p key={index} className={`px-10 p-2 text-inpt font-semibold text-black-400 cursor-pointer ${selectedCategory === category ? "bg-blue-100" : ""}`} onClick={() => setSelectedCategory(category)}>{t(category.text)}</p>    
                        ))}
                    </div>
                    <div className="flex w-full flex-col px-10">
                        <div className="text-black-500 text-inpt">
                            <Row isFirst={true} data={{customerName: t("dashboard.customerName"), medicineName: t("dashboard.medicineName"), PhoneNum: t("dashboard.contactNumber"), date: t("dashboard.requestDate"), quantity: t("dashboard.quantity"), status: t("dashboard.status")}} />

                        </div>
                        {medicineReqData && medicineReqData.map((req) => (
                            <div key={req.id}
                                className="flex border-t border-gray-200 w-full items-center text-inpt"
                                onClick={() => router.push(`/pharmacy-dashboard/medicine-requests/request-details/${req.id}`)}
                            >
                            <Row 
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
