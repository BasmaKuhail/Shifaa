import { useTranslation } from "next-i18next";
import { MedicineRequestContext } from "@/contexts/MedREquests";
import { MedicineRequest } from "@/services/requestMed";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import Card from "../PharmacyInfo/CardContainer";
import Columen from "@/components/adminDashboard/requests/columen";
import { getDosageFormImage } from "@/config/medicationFormImages";
import Available from "@/public/icons/interactMed/available";
import Unavailable from "@/public/icons/interactMed/unavailable";
import Alternative from "@/public/icons/interactMed/alternative";
import Inventory from "@/public/icons/interactMed/inventory";
import Input from "@/components/register/input";
import Arrows from "@/public/icons/interactMed/arrows";
import PetrolBtn from "../PharmacyInfo/invitePopup/PetrolBtn";
import send from "@/public/icons/interactMed/send.svg"
import EmptyPetrolBtn from "@/components/adminDashboard/requests/EpmtyPetrolBtn";
import { getPharmacyMedicines, MedicinesApiResponse } from "@/services/medication";
import { searchMedicines } from "@/services/searchMedicine";
import { Autocomplete, TextField } from "@mui/material";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
export default function ReqDetails() {
  const { t, i18n } = useTranslation("common");
    const [request, setRequest] = useState<MedicineRequest | null>(null);

    const router = useRouter()

    const { getRequestById , loading, error } = useContext(MedicineRequestContext)
    const [expectedDate, setExpectedDate] = useState<string>("");

    const interact = [
        {id:0, key:"available", icon:Available, title: t("dashboard.available"), discription: t("dashboard.weHaveThisMedicineInStock"), color: "green"},
        {id:1, key:"unavailable", icon:Unavailable, title: t("dashboard.unavailable"), discription: t("dashboard.thisMedicineIsOutOfStock"), color: "red"},
        {id:2, key:"alternative", icon:Alternative, title: t("dashboard.alternativeAvailable"), discription: t("dashboard.weHaveAnAlternativeMedicine"), color: "perpole"},
        {id:3, key:"request", icon:Inventory, title: t("dashboard.medicineCanBeOrdered"), discription: t("dashboard.weCanOrderThisMedicineFromThe"), color: "orange"},
    ]

    const [selectedStatus, setSelectedStatus] = useState<number>(0);
    const [isRequest, setIsRequest] = useState(false);
    const [isAlternative, setIsAlternative] = useState(false);
    type MedicineOption = MedicinesApiResponse["data"][number];

    const [medicines, setMedicines] = useState<MedicineOption[]>([]);
    const [medicineSearch, setMedicineSearch] = useState("");
    const [selectedMedicine, setSelectedMedicine] =
        useState<MedicineOption | null>(null);

    const [medicinesLoading, setMedicinesLoading] = useState(false);
    const [medicinesError, setMedicinesError] = useState(false);

    const {pharmacy} = useContext(PharmacyContext);

    useEffect(() => {
        if (!isAlternative || !pharmacy) return;

        let cancelled = false;

        setMedicinesLoading(true);
        setMedicinesError(false);

        const timeout = setTimeout(async () => {
            try {
                const response = await getPharmacyMedicines(pharmacy?.id, {
                    perPage: 20,
                    search: medicineSearch,
                });

                if (!cancelled) {
                    setMedicines(response.data);
                }
            } catch (error) {
                if (!cancelled) {
                    setMedicines([]);
                    setMedicinesError(true);
                }

                console.error("Failed to fetch medicines:", error);
            } finally {
                if (!cancelled) {
                    setMedicinesLoading(false);
                }
            }
        }, 400);

        return () => {
            cancelled = true;
            clearTimeout(timeout);
        };
    }, [medicineSearch, isAlternative]);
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
        <Card title={t("dashboard.requestDetails")} >
            <div className="bg-blue-1000 text-white px-3 py-2 font-[500] text-21px rounded-t-[10px] border-b border-black-200">{t("dashboard.requestDetails")}</div>

                {loading && <p>{t("dashboard.loadingDetails")}</p>}
                {error && <p className="text-red-500">{error}</p>}
                {!loading && !error && request === null && (
                    <p className="text-red-500">{t("dashboard.requestDetailsNotFound")}</p>
                )}
               {request && (
                    <div className="grid grid-cols-1 xl:grid-cols-[3fr_2fr]
                        border border-black-200 rounded-b-[10px] overflow-hidden mb-10">

                        {/* Request details */}
                        <div className="grid grid-rows-6 min-w-0
                            border-b xl:border-b-0 xl:border-l border-black-200">

                            <Columen c1={t("dashboard.patientName")} c2="" fill />

                            <Columen c1={t("dashboard.phoneNumber")} c2="" fill />

                            <Columen
                                c1={t("dashboard.requestDate")}
                                c2={new Date(request.created_at).toLocaleDateString(i18n.language === "en" ? "en" : "ar-PS")}
                                fill
                            />

                            <Columen
                                c1={t("dashboard.medicineName")}
                                c2={request.medicine_name}
                                fill
                            />

                            <Columen
                                c1={t("dashboard.dosageForm2")}
                                c2={request.dosage_form}
                                fill
                            />

                            <Columen c1={t("dashboard.quantity")} c2="" fill last />
                        </div>

                        {/* Medicine information */}
                        <div className="flex flex-col gap-4 bg-blue-100
                            rounded-[10px] m-3 p-4 sm:p-5 min-w-0">

                            <div className="flex flex-row items-center gap-4">
                                {DosageIcon && (
                                    <DosageIcon
                                        className="w-16 h-16 sm:w-24 sm:h-24
                                            shrink-0 rounded-full"
                                    />
                                )}

                                <div className="flex flex-col items-start gap-2 min-w-0">
                                    <p className="font-[500] text-sm">
                                        {t("dashboard.medicineInformation")}
                                    </p>

                                    <p className="font-[500] text-lg sm:text-21px break-words">
                                        {request.medicine_name}
                                    </p>

                                    {request.dosage_form && (
                                        <span className="bg-blue-80 px-3 py-1
                                            rounded-[10px] text-12px">
                                            {request.dosage_form}
                                        </span>
                                    )}

                                    {request.strength && <p>{request.strength}</p>}
                                </div>
                            </div>

                            <hr className="border-blue-1000/20" />

                            <div className="flex flex-col gap-2">
                                <p className="text-sm font-[500]">
                                    {t("dashboard.customerNotes")}
                                </p>

                                <div className="border border-blue-1000
                                    rounded-[10px] p-3 break-words">
                                    <p className="text-sm">
                                        { t("dashboard.noNotes")}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            
            <div className="bg-blue-1000 text-white px-3 py-2 font-[500] text-21px rounded-t-[10px] border-b border-black-200">{t("dashboard.pharmacyResponse")}</div>
            <div className="w-full flex flex-col gap-5 border border-black-200 pl-3 rounded-b-[10px] mb-10 p-3">
                <div>
                <nav className='flex gap-2 flex-row items-center'>
                    <p className="font-bold text-btn">{t("dashboard.status")}</p>
                    <nav className='flex gap-2 flex-row items-center'><span className="text-red-500 text-btn">*</span></nav>
                </nav>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-5">
                    {interact.map((status) => (
                        <button
                            type="button"
                            key={status.id}
                            aria-pressed={selectedStatus === status.id}
                            onClick={() => {setSelectedStatus(status.id); status.key==="request" ? setIsRequest(true) : setIsRequest(false); "alternative"===status.key ? setIsAlternative(true) : setIsAlternative(false)}}
                            className={`flex flex-row items-start gap-2
                                cursor-pointer border rounded-[10px]
                                p-3 text-start min-w-0 transition-colors
                                ${
                                    selectedStatus === status.id
                                        ? "border-blue-1000 bg-blue-100"
                                        : "border-gray-300"
                                }`}
                        >
                            <div className={`flex shrink-0 items-center
                                justify-center rounded-full border-2 w-4 h-4
                                ${
                                    selectedStatus === status.id
                                        ? "border-blue-1000"
                                        : "border-gray-300"
                                }`}
                            >
                                <div className={`rounded-full w-2 h-2
                                    ${
                                        selectedStatus === status.id
                                            ? "bg-blue-1000"
                                            : ""
                                    }`}
                                />
                            </div>

                            <div className="shrink-0">
                                <status.icon />
                            </div>

                            <div className="flex flex-col gap-1 min-w-0">
                                <p className="font-[500] text-btn">
                                    {status.title}
                                </p>

                                <p className="text-inpt text-gray-500">
                                    {status.discription}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
                    <Input
                        isRequired={false}
                        label={t("dashboard.notes")}
                        inputText={t("dashboard.addOptionalNotes")}
                        type="textarea"
                        onChange={() => {}}
                        isTrue={true}
                        value=""
                    />
                    {isRequest &&
                        <div className="flex flex-col gap-2 w-full">
                            <label
                                htmlFor="expectedDate"
                                className="flex items-center gap-2 font-[500] text-btn"
                            >
                                {t("dashboard.expectedAvailabilityDate")}
                                <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="expectedDate"
                                type="date"
                                value={expectedDate}
                                onChange={(e) => setExpectedDate(e.target.value)}
                                min={new Date().toLocaleDateString("en-CA")}
                                required
                                className="w-full border border-gray-400 rounded-[10px]
                                    px-3 py-2.5 bg-transparent outline-none cursor-pointer
                                    focus:border-blue-1000 transition-colors"
                            />
                        </div>
                    }
                </div>
                {isAlternative && 
                    <div className="flex-col flex gap-5 w-full border border-gray-300 rounded-[10px] p-2 bg-p bg-perpol-100">
                        <div className="flex flex-row gap-2 items-center">
                           <Arrows className="text-perpol-200 w-6 h-6"/>
                            <p className="text-perpol-200 font-bold">{t("dashboard.alternativeMedicineDetails")}</p> 
                            <nav className='flex gap-2 flex-row items-center'><span className="text-red-500 text-btn">*</span></nav>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 w-full ">
                            <div className="col-span-2 w-full min-w-0">
                                {/* choose medicne from inventory */}
                                <label className="flex items-center gap-2 font-bold text-sm mb-2">
                                    {t("dashboard.alternativeMedicine")}
                                    <span className="text-red-500">*</span>
                                </label>

                                <Autocomplete
                                    fullWidth
                                    size="small"
                                    options={medicines}
                                    value={selectedMedicine}
                                    loading={medicinesLoading}
                                    filterOptions={(options) => options}
                                    getOptionLabel={(medicine) => medicine.trade_name ?? ""}
                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                    onChange={(_, value) => setSelectedMedicine(value)}
                                    onInputChange={(_, value, reason) => {
                                        if (reason === "input" || reason === "clear") {
                                            setMedicineSearch(value);
                                        }
                                    }}
                                    loadingText={t("dashboard.searching")}
                                    noOptionsText={
                                        medicinesError
                                            ? t("dashboard.couldNotLoadMedicines2")
                                            : t("dashboard.noMedicinesFound")
                                    }
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            placeholder={t("dashboard.searchForAMedicine")}
                                            sx={{
                                                "& .MuiOutlinedInput-root": {
                                                    borderRadius: "10px",
                                                    backgroundColor: "#FFFFFF",
                                                    fontFamily: "inherit",

                                                    "&.Mui-focused fieldset": {
                                                        borderColor: "#934DFC",
                                                    },
                                                },
                                            }}
                                        />
                                    )}
                                />
                            </div>
                            <Input
                                label={t("dashboard.quantity")}
                                inputText="0"
                                type="number"
                                onChange={() => {}}
                                isTrue={true}
                                value=""
                            />
                            <Input
                                label={t("dashboard.dosageForm3")}
                                inputText={t("dashboard.dosageForm3")}
                                type="text"
                                onChange={() => {}}
                                isTrue={true}
                                value=""
                            />
                        </div>
                    </div>

                }
            </div>
            <div className="flex flex-row items-center gap-5">
                <PetrolBtn icon={send} text={t("dashboard.send")} onClick={() => {}}/>
                <EmptyPetrolBtn text={t("dashboard.cancel")} onClick={()=>{}} />
            </div> 
        </Card>
    );
}
