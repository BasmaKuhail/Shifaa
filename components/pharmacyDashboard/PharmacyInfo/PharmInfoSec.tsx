import { useTranslation } from "next-i18next";
import Card from "./CardContainer";
import { useContext, useEffect, useRef, useState } from "react";
import PetrolBtn from "./invitePopup/PetrolBtn";
import ImageProfile from "@/components/EditProfile/Image";
import Input from "@/components/register/input";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
import { deletePharmacy, updatePharmacyData } from "@/services/pharmacy";
import { showAlert } from "@/components/alerts/AlertContainer";
import { getApiErrorMessage } from "@/utils/getApiErrorMessage";
import { validateInput } from "@/utils/ValidateInput";
import PopupContainer from "./PopUpContainer";
import { useRouter } from "next/router";
import { getRegions, getSubRegions } from "@/services/regions";
import { Region } from "@/types/RegionType";
export default function PharmInfoSec ({pharmacistRole}:{pharmacistRole:"staff" | "owner" | undefined}){
  const { t } = useTranslation("common");
    type PharmacyInfo = {
        logo: string | File | null;
        name: string;
        address: string;
        region_id: string;
        sub_region_id: string;
        phone: string;
    };
    const {pharmacy, loading} = useContext(PharmacyContext);

    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const route = useRouter();
    const handleDeletePharmacy = async () => {
        setShowDeleteConfirmation(false);
        if(pharmacy){
            try{
                await deletePharmacy(pharmacy.id);
                showAlert({
                    type:"Success",
                    title:t("common.success"),
                    message: t("dashboard.pharmacyDeletedSuccessfully")
                })
            route.push("/")
            }catch (error: unknown) {
                showAlert({
                type: "Error",
                title: t("dashboard.error"),
                message: getApiErrorMessage(error, t("dashboard.somethingWentWrongPleaseTryAgainLater")),
            });
        }
    }}
    const getInitialPharmacyInfo = (): PharmacyInfo => ({
        logo: pharmacy?.logo ?? null,
        name: pharmacy?.name ?? "",
        address: pharmacy?.address ?? "",
        region_id: pharmacy?.region_id ? String(pharmacy.region_id) : "",
        sub_region_id: pharmacy?.sub_region_id ? String(pharmacy.sub_region_id) : "",
        phone: pharmacy?.phone ?? "",
    });

    const [regions, setRegions] = useState<Region[]>([]);
    const [subRegions, setSubRegions] = useState<Region[]>([]);
    const [subRegionsLoading, setSubRegionsLoading] = useState(false);

    const handleRegionChange = async (regionId: string) => {
        setPharmacyInfo((current) => ({ ...current, region_id: regionId, sub_region_id: "" }));
        setSubRegions([]);
        if (!regionId) return;

        try {
            setSubRegionsLoading(true);
            setSubRegions(await getSubRegions(Number(regionId)));
        } catch (error) {
            console.error("Failed to load sub-regions", error);
        } finally {
            setSubRegionsLoading(false);
        }
    };

    useEffect(() => {
        void getRegions().then(setRegions).catch((error) => {
            console.error("Failed to load regions", error);
        });
    }, []);

    useEffect(() => {
        if (!pharmacy?.region_id) return;
        setSubRegionsLoading(true);
        void getSubRegions(pharmacy.region_id)
            .then(setSubRegions)
            .catch((error) => console.error("Failed to load sub-regions", error))
            .finally(() => setSubRegionsLoading(false));
    }, [pharmacy?.region_id]);

    useEffect(() => {
        if (pharmacy) {
            setPharmacyInfo(getInitialPharmacyInfo())
        }
    }, [pharmacy]);

    const [pharmacyInfo, setPharmacyInfo] = useState(getInitialPharmacyInfo());
    const updatePharmacyInfo = async() => {
        
        if(pharmacy){
            // if no change show alert
            const hasChanges =
                pharmacyInfo.name.trim() !== pharmacy.name.trim() ||
                pharmacyInfo.address.trim() !== pharmacy.address.trim() ||
                pharmacyInfo.region_id !== String(pharmacy.region_id ?? "") ||
                pharmacyInfo.sub_region_id !== String(pharmacy.sub_region_id ?? "") ||
                pharmacyInfo.phone.trim() !== pharmacy.phone.trim() ||
                pharmacyInfo.logo instanceof File ||
                pharmacyInfo.logo !== pharmacy.logo;

            if (!hasChanges) {
                showAlert({
                type: "Hint",
                title: t("dashboard.notice"),
                message: t("dashboard.noChangesWereMade"),
                });

                return;
            }
            //if not vaild change
            if(!(
                validateInput(pharmacyInfo.name, 'text').isValid &&
                validateInput(pharmacyInfo.address, 'text').isValid &&
                pharmacyInfo.region_id !== "" &&
                pharmacyInfo.sub_region_id !== "" &&
                validateInput(pharmacyInfo.phone, 'mobile').isValid
            )){
                showAlert({
                    type: "Hint",
                    title: t("dashboard.notice"),
                    message: t("dashboard.oneOrMoreFieldsContainInvalidInformation"),
                });

                return;
            }
            // if change update
            try{
                await updatePharmacyData(
                    pharmacy?.id, 
                    {
                        name: pharmacyInfo.name, 
                        address: pharmacyInfo.address, 
                        sub_region_id: Number(pharmacyInfo.sub_region_id),
                        phone: pharmacyInfo.phone,
                        logo: pharmacyInfo.logo
                    });
                showAlert({
                    type:"Success",
                    title:t("common.success"),
                    message: t("dashboard.informationUpdatedSuccessfully")
                })
            }catch (error: unknown) {
                showAlert({
                type: "Error",
                title: t("dashboard.error"),
                message: getApiErrorMessage(error, t("dashboard.somethingWentWrongPleaseTryAgainLater")),
                });
            }
        } 
    }
    console.log(pharmacy)
    return(
        <Card title={t("dashboard.pharmacyAccountInformation")}>
            {showDeleteConfirmation && (
                <PopupContainer onClose={() => setShowDeleteConfirmation(false)}>
                        <p className="text-lg font-semibold m-4 mt-6">{t("dashboard.areYouSureYouWantToDelete")}</p>
                        <p className="text-sm text-gray-600 mb-6">{t("dashboard.thisActionCannotBeUndone")}</p>
                        <div className="flex justify-end gap-4">
                            <button
                                onClick={handleDeletePharmacy}
                                className="cursor-pointer px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors duration-300"
                            >
                                {t("dashboard.delete")}
                            </button>
                            <button
                                onClick={() => setShowDeleteConfirmation(false)}
                                className="cursor-pointer px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors duration-300"
                            >
                                {t("dashboard.cancel")}   
                            </button>
                        </div>
                </PopupContainer>
            )}
            {loading ? (
                <div className="flex flex-col w-full gap-10 items-center">
                    {t("dashboard.loadingInformation")}
                </div>
            ) : (<>
                <div className="flex flex-col w-full gap-10 pb-5">
                    <div className="relative w-full h-[150px]">
                        {/* <div className="relative rounded-[12px] w-full bg-black-50 h-[200px]">
                            <Image src={phamBg} alt="defult bg"className="h-[200px] w-full opacity-[20%] relative rounded-[12px] w-full"/>
                        </div>
                            <div className="absolute top-3 right-3 ">
                                <Btn text="تعديل الصورة" icon={editIcon} onClick={() => fileInputRef.current?.click()} />
                            </div> */}

                        <div className="absolute left-1/2 -translate-x-1/2 top-[0px] w-full">
                            <ImageProfile
                                imageUrl={pharmacy?.logo || null}
                                width={150}
                                isUser={false}
                                isCircle={true}
                                onImageChange={(file) => {
                                    console.log("New pharmacy logo:", file);
                                }}
                                onDeleteImage={() => {
                                    console.log("Delete pharmacy logo");
                                }}
                                setPharmacyInfo={setPharmacyInfo}
                            />
                        </div>
                </div> 
                <div className="flex flex-col gap-3 mt-15">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full">
                        <Input 
                            label={t("dashboard.pharmacyName")} 
                            inputText={pharmacy ? pharmacy.name : ""}
                            type="text" 
                            value={pharmacyInfo.name} 
                            onChange={(value) => setPharmacyInfo({ ...pharmacyInfo, name: typeof value === 'string' ? value : ''})} 
                            isTrue={validateInput(pharmacyInfo.name, 'text').isValid}
                        />
                        <div className="flex flex-col gap-2" >
                            <label className="text-sm font-bold text-start">{t("dashboard.region")}</label>
                            <select
                                value={pharmacyInfo.region_id}
                                onChange={(event) => void handleRegionChange(event.target.value)}
                                className="region-select border border-[#D1D1D1] rounded-inpt p-2 w-full text-start h-[52px] md:h-[45px] focus:outline-none focus:border-[#1A71F6]"
                            >
                                <option value="">{t("dashboard.selectARegion")}</option>
                                {regions.map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-col gap-2" >
                            <label className="text-sm font-bold text-start">{t("dashboard.subregion")}</label>
                            <select
                                value={pharmacyInfo.sub_region_id}
                                onChange={(event) => setPharmacyInfo({ ...pharmacyInfo, sub_region_id: event.target.value })}
                                disabled={!pharmacyInfo.region_id || subRegionsLoading}
                                className="region-select border border-[#D1D1D1] rounded-inpt p-2 w-full text-start h-[52px] md:h-[45px] focus:outline-none focus:border-[#1A71F6]"
                            >
                                <option value="">{subRegionsLoading ? t("dashboard.loading") : t("dashboard.selectASubregion")}</option>
                                {subRegions.map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}
                            </select>
                        </div>
                        <Input 
                            label={t("dashboard.detailedAddress")}
                            type="text" 
                            inputText={pharmacy ? pharmacy.address : ""} 
                            value={pharmacyInfo.address} 
                            onChange={(value) => setPharmacyInfo({ ...pharmacyInfo, address: typeof value === 'string' ? value : ''})} 
                            isTrue={validateInput(pharmacyInfo.address, 'text').isValid}
                        />
                        <Input 
                            label={t("dashboard.phoneNumber")} 
                            type="text" 
                            inputText={pharmacy ? pharmacy.phone : ""} 
                            value={pharmacyInfo.phone} 
                            onChange={(value) => setPharmacyInfo({ ...pharmacyInfo, phone: typeof value === 'string' ? value : ''})} 
                            isTrue={validateInput(pharmacyInfo.phone, 'mobile').isValid}
                        />
                        <Input 
                            label={t("dashboard.owner")} 
                            type="text" 
                            inputText={ ""} 
                            value={pharmacy ? pharmacy.owner?.first_name + " " + pharmacy.owner?.last_name  : ""} 
                            onChange={() => {}} 
                            isTrue={true}
                            editable={false}
                        />
                    </div>
                </div>
                <div className="flex flex-row justify-between items-center mt-5">
                    <div className="flex flex-row items-center gap-5 ">
                        <PetrolBtn text={t("dashboard.updateInformation")} onClick={() => updatePharmacyInfo()} />
                        <p onClick={() => setPharmacyInfo(getInitialPharmacyInfo())} className="underline text-sm text-gray-600 cursor-pointer"> {t("dashboard.cancel")} </p>
                    </div>
                    {pharmacistRole==="owner" &&
                        <button
                            onClick={() => setShowDeleteConfirmation(true)}
                            
                            className="w-fit px-5 bg-red-500 rounded-[12px] text-white flex flex-row items-center justify-center gap-2 px-4 py-2 hover:bg-red-600 transition-colors duration-300 cursor-pointer" 
                        >
                            <p className="text-inpt font-[500]">{t("dashboard.deletePharmacy")}</p>
                        </button>
                    }
                </div>
            </div></>)}
        </Card>
    )
}
