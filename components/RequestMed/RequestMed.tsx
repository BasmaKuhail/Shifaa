import { use, useContext, useEffect, useState } from "react";
import Input from "../register/input";
import { UserContext } from "@/contexts/UserContext";
import { Request, requestMed } from "@/services/requestMed";
import { validateInput } from "@/utils/ValidateInput";
import Regions from "./RegionSelector";
import PetrolBtn from "../pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import { showAlert } from "../alerts/AlertContainer";
import AddImage from "../pharmacyDashboard/addMedicine/AddImage";
import { getAllPharmacies, PharmaciesApiResponse } from "@/services/pharmacies";
import { PharmacyApiResponse } from "@/services/pharmacy";
import { useTranslation } from "next-i18next";

export default function RequestMedication(){
    const { t } = useTranslation("common");
    const {user, setUser, loading} = useContext(UserContext);
    const getInitialUserInfo = () => ({
        firstName:  user?.firstName || '',
        lastName: user?.lastName || '',
        mobileNum: user?.mobileNum || '',
        location: user?.location || '',
    });
    const [userInfo, setUserInfo] = useState(getInitialUserInfo());
    const [regionId, setRegionId] = useState<string | undefined>(undefined);
    const [subRegionId, setSubRegionId] = useState<string | undefined>(undefined);

    const [pharmacies, setPharmacies] = useState<PharmacyApiResponse[]>();
    const [pharmaciesLoading, setPharmaciesLoading] = useState(false);
    const [pharmaciesError, setPharmaciesError] = useState<string>();
    const [selectedPharmId, setSelectedPharmId] = useState<number>();

    useEffect(() => {
        let cancelled = false;

        setSelectedPharmId(undefined);
        setPharmacies(undefined);
        setPharmaciesError(undefined);

        if (!regionId && !subRegionId) {
            setPharmaciesLoading(false);
            return;
        }
        console.log("Location filters:", {
            regionId,
            subRegionId,
        });
        
        const fetchPharmacies = async () => {
            setPharmaciesLoading(true);

            try {
                const result = await getAllPharmacies({
                    regionId: Number(regionId),
                    subregionId: Number(subRegionId),
                });

                if (!cancelled) {
                    setPharmacies(result.pharmacies);
                }
            } catch (error: unknown) {
                if (!cancelled) {
                    setPharmaciesError(
                        error instanceof Error
                            ? error.message
                            : t("request.loadPharmaciesError")
                    );
                }
            } finally {
                if (!cancelled) {
                    setPharmaciesLoading(false);
                }
            }
        };

        void fetchPharmacies();

        return () => {
            cancelled = true;
        };
    }, [regionId, subRegionId, t]);


    const [requestInfo, setRequestInfo] = useState<Request>({
        medicine_name: '',
        patient_age: undefined,
        image: undefined,
        sub_regions_id: Number(subRegionId) || undefined,
        region_id: Number(regionId) || undefined,
        pharmacy_id: undefined,
        dosage_form: '',
        strength:'',
        quantity:undefined,
        notes:'',
    })

const handleSubmit = async () => {
    const medicineName = requestInfo.medicine_name.trim();

    if (!validateInput(medicineName, "text").isValid) {
        showAlert({
            title: t("common.error"),
            type: "Error",
            message: t("request.nameRequired"),
        });
        return;
    }
    if (requestInfo.patient_age && requestInfo.patient_age<0) {
        showAlert({
            title: t("common.error"),
            type: "Error",
            message: t("request.ageInvalid"),
        });
        return;
    }
    try {
        await requestMed({
            ...requestInfo,
            medicine_name: medicineName,
            region_id: regionId ? Number(regionId) : undefined,
            sub_regions_id: subRegionId ? Number(subRegionId) : undefined,
        });
        showAlert({
            title: t("common.success"),
            type: "Success",
            message: t("request.sent"),
        });
    } catch (error: unknown) {
        showAlert({
            title: t("common.error"),
            type: "Error",
            message: error instanceof Error ? error.message : t("request.failed"),
        });
    }
};

    return(
        <div className="flex flex-col gap-5 md:gap-10 md:mt-0">
            <p className="font-semibold text-27px">{t("request.title")}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                <Input 
                    label={t("common.name")}
                    type="text" 
                    inputText={user? user.firstName + " " + user.lastName : t("common.loading")}
                    value={userInfo.firstName} 
                    onChange={() =>{}} 
                    editable={false}
                    isTrue={true} 
                />
                <Input 
                    label={t("common.phone")}
                    type="text" 
                    inputText={t("request.phonePlaceholder")}
                    value={userInfo.mobileNum} 
                    onChange={(value) => setUserInfo({ ...userInfo, mobileNum: typeof value === 'string' ? value : ''})}
                    isTrue={validateInput(userInfo.mobileNum, 'mobile').isValid}
                /> 
                <Regions isRequired={false} regionId={regionId} setRegionId={setRegionId} subRegionId={subRegionId} setSubRegionId={setSubRegionId} />

                <div className="flex flex-col gap-2">
                    <nav className="flex gap-2 items-center">
                        <label className="text-sm font-bold">
                            {t("request.pharmacy")}
                        </label>

                        <span className="text-gray-400 text-input">
                            {t("common.optional")}
                        </span>
                    </nav>

                    <select
                        value={selectedPharmId ?? ""}
                        onChange={(event) =>
                            setSelectedPharmId(
                                event.target.value
                                    ? Number(event.target.value)
                                    : undefined
                            )
                        }
                        disabled={
                            pharmaciesLoading ||
                            (!regionId && !subRegionId)
                        }
                        className="border border-[#D1D1D1] rounded-inpt p-2 
                                w-full text-start h-[52px] md:h-[45px]
                                focus:outline-none focus:border-[#1A71F6]
                                disabled:opacity-60"
                    >
                        <option value="">
                            {pharmaciesLoading
                                ? t("common.loading")
                                : !regionId && !subRegionId
                                ? t("request.selectRegionFirst")
                                : t("request.selectPharmacy")}
                        </option>

                        {pharmacies?.map((pharmacy) => (
                            <option key={pharmacy.id} value={pharmacy.id}>
                                {pharmacy.name}
                            </option>
                        ))}
                    </select>

                    {pharmaciesError && (
                        <p className="text-sm text-red-500">
                            {pharmaciesError}
                        </p>
                    )}
                </div>
            </div>
            
            <p className="text-inpt md:text-btn font-[500] ">{t("request.medicineInfo")}</p>
            <div className="flex flex-col gap-4">
                <Input
                    label={t("request.medicineName")}
                    inputText={t("request.medicinePlaceholder")}
                    type="text"
                    value={requestInfo.medicine_name} 
                    onChange={
                            (value) => setRequestInfo({
                                ...requestInfo, medicine_name: typeof value === 'string' ? value : ''
                            })} 
                    isTrue={validateInput(requestInfo.medicine_name, 'text').isValid} 
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                    <Input
                        value={requestInfo.patient_age?.toString() ?? ""}
                        onChange={(value) => {
                            const rawValue = String(value ?? "").trim();
                            const age = rawValue === "" ? undefined : Number(rawValue);

                            setRequestInfo((previous) => ({
                                ...previous,
                                patient_age: age,
                            }));
                        }}
                        isTrue={
                            requestInfo.patient_age === undefined ||
                            (Number.isInteger(requestInfo.patient_age) &&
                                requestInfo.patient_age > 0)
                        }
                        label={t("request.patientAge")}
                        inputText={t("request.patientAgePlaceholder")}
                        type="number"
                    />
                    <Input
                        value={requestInfo.dosage_form || ''}
                        onChange={(value) => setRequestInfo({
                                ...requestInfo, dosage_form: typeof value === 'string' ? value : ''
                        })}
                        isTrue={requestInfo.dosage_form ? validateInput(requestInfo.dosage_form, 'text').isValid : true}
                        label={t("request.dosageForm")}
                        inputText={t("request.dosagePlaceholder")}
                        type="text"
                        isRequired={false}
                    />
                    <Input
                        value={requestInfo.strength || ''}
                        onChange={(value) => setRequestInfo({
                                ...requestInfo, strength: typeof value === 'string' ? value : ''
                        })}
                        isTrue={requestInfo.strength ? validateInput(requestInfo.strength, 'text').isValid || (Number(requestInfo.strength) > 0) : true}
                        label={t("request.strength")}
                        inputText={t("request.strengthPlaceholder")}
                        type="text"
                        isRequired={false}
                    />
                    <Input
                        value={requestInfo.quantity?.toString() ?? ""}
                        onChange={(value) => {
                            const rawValue = String(value ?? "").trim();
                            const quantity = rawValue === "" ? undefined : Number(rawValue);

                            setRequestInfo((previous) => ({
                                ...previous,
                                quantity: quantity,
                            }));
                        }}
                        isTrue={
                            requestInfo.quantity === undefined ||
                            (Number.isInteger(requestInfo.quantity) &&
                                requestInfo.quantity > 0)
                        }
                        label={t("request.quantity")}
                        inputText={t("request.quantityPlaceholder")}
                        type="number"
                        isRequired={false}
                    />
                </div>
                 <Input
                        value={requestInfo.notes || ''}
                        onChange={(value) => setRequestInfo({
                                ...requestInfo, notes: typeof value === 'string' ? value : ''
                        })}
                        isTrue={true}
                        label={t("request.notes")}
                        inputText={t("request.notesPlaceholder")}
                        type="textarea"
                        isRequired={false}
                    />
                <nav className="flex flex-row gap-2 ">
                    <label className="text-sm font-bold text-start">{t("request.prescription")}</label>
                    <label className="text-sm text-gray-400">{t("common.optional")}</label>
                </nav>
                <AddImage
                    label={t("request.prescription")}
                    onImageChange={(
                        file: File | null,
                    ) => {
                    setRequestInfo(
                        (previousData) => ({
                         ...previousData,
                         image: file,
                    }),
                  );
                }}
                />
            </div>
            <PetrolBtn text={t("request.send")} onClick={handleSubmit} />
        </div>
    )
}
