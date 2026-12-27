"use client";

import { useTranslation } from "next-i18next";

import Input from "@/components/register/input";
import Card from "../PharmacyInfo/CardContainer";
import PetrolBtn from "../PharmacyInfo/invitePopup/PetrolBtn";
import Dropdown from "../addMedicine/DropDownInput";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";

import {
  getMedicineDetails,
  Medicine,
} from "@/services/medication";
import { showAlert } from "@/components/alerts/AlertContainer";
import { IconImage as Image } from "@/components/home/Icon";
import ArrowRight from "@/public/icons/error/arrowRight";
import { getDosageFormImage } from "@/config/medicationFormImages";
import DeleteMedPopup from "./DeletePopup";

const initialMedicineData: Medicine = {
  id: 0,
  scientific_name: "",
  trade_name: "",
  dosage_form: "",
  strength: "",
  price: null,
  is_available:true,
  medication_photo: null,
};

export default function MedDetails() {
  const { t, i18n } = useTranslation("common");
  const router = useRouter();

  const [medicineData, setMedicineData] =
    useState<Medicine>(initialMedicineData);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadedMedicineRef = useRef<string | null>(null);
  const [imageSource, setImageSource] = useState<string | null>(null);

  // const [medicine_id, setMedicineId] = useState<number>(0);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }
    
    
    const medicineId = Number(router.query.id);
    // setMedicineId(medicineId);;
    const pharmacyId = Number(router.query.pharmacy_id);


    const hasInvalidParams =
      !Number.isInteger(medicineId) ||
      medicineId <= 0 ||
      !Number.isInteger(pharmacyId) ||
      pharmacyId <= 0;

    if (hasInvalidParams) {
      setHasError(true);
      setIsLoading(false);

      showAlert({
        type: "Error",
        title: i18n.t("dashboard.error"),
        message: i18n.t("dashboard.invalidMedicineOrPharmacyInformation"),
      });

      return;
    }

    const requestKey = `${pharmacyId}-${medicineId}`;

    if (loadedMedicineRef.current === requestKey) {
      return;
    }

    loadedMedicineRef.current = requestKey;

    const fetchMedicineDetails = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        const medicine = await getMedicineDetails(
          pharmacyId,
          medicineId,
        );
        setImageSource(medicine?.medication_photo || null)
        if (!medicine) {
          loadedMedicineRef.current = null;
          setHasError(true);

          showAlert({
            type: "Error",
            title: i18n.t("dashboard.error"),
            message: i18n.t("dashboard.medicineNotFound"),
          });

          return;
        }

        setMedicineData(medicine);
      } catch (error) {
        console.error(
          "Failed to load medicine details:",
          error,
        );

        loadedMedicineRef.current = null;
        setHasError(true);

        showAlert({
          type: "Error",
          title: i18n.t("dashboard.error"),
          message: i18n.t("dashboard.couldNotLoadMedicineInformation"),
        });
      } finally {
        setIsLoading(false);
      }
    };

    void fetchMedicineDetails();
  }, [
    i18n,
    router.isReady,
    router.query.id,
    router.query.pharmacy_id,
  ]);

  const imageToDisplay =
    imageSource ?? getDosageFormImage(medicineData.dosage_form);

  const [showPopup, setShowPopup] = useState(false);
  if (isLoading) {
    return (
      <div
        
        className="flex min-h-64 w-full items-center justify-center"
      >
        <p className="text-black-500">
          {t("dashboard.loadingMedicineInformation")}
        </p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        
        className="flex min-h-64 w-full items-center justify-center"
      >
        <p className="text-black-500">
          {t("dashboard.couldNotDisplayMedicineInformation")}
        </p>
      </div>
    );
  }

  return (
    <div
      
      className="mb-40 mt-13 flex w-full flex-col gap-10"
    >
      <div className="flex flex-row items-center gap-5 cursor-pointer ">
          <div onClick={() => router.push("/pharmacy-dashboard/my-medicines")}><ArrowRight className="text-black-600 hover:text-blue-1000" /></div>
        
        <h1 className="text-27px font-semibold">
          {t("dashboard.medicineDetails")}
        </h1>
      </div>


      <Card title={t("dashboard.medicineInformation")}>
        <div className="flex w-full flex-col px-10">
          <div className="text-inpt text-black-500">
            <Dropdown
              label={t("dashboard.scientificName")}
              placeholder=""
              value={String(medicineData.id)}
              options={[
                {
                  label: medicineData.scientific_name,
                  value: String(medicineData.id),
                },
              ]}
              onChange={() => undefined}
              isTrue={Boolean(medicineData.scientific_name)}
              editable={false}
            />

            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label={t("dashboard.brandName")}
                type="text"
                inputText={t("dashboard.brandName")}
                value={medicineData.trade_name}
                onChange={() => undefined}
                isTrue={Boolean(medicineData.trade_name)}
                errorMsg=""
                editable={false}
              />

              <Input
                label={t("dashboard.form")}
                type="text"
                inputText={t("dashboard.dosageForm")}
                value={medicineData.dosage_form}
                onChange={() => undefined}
                isTrue={Boolean(medicineData.dosage_form)}
                errorMsg=""
                editable={false}
              />

              <Input
                label={t("dashboard.strength")}
                type="text"
                inputText={t("dashboard.strength")}
                value={medicineData.strength ?? ""}
                onChange={() => undefined}
                isTrue={Boolean(medicineData.strength)}
                errorMsg=""
                editable={false}
              />

              <Input
                label={t("dashboard.price")}
                type="number"
                inputText={t("dashboard.price")}
                value={
                  medicineData.price !== null
                    ? String(medicineData.price)
                    : ""
                }
                onChange={() => undefined}
                isTrue={
                  medicineData.price !== null &&
                  medicineData.price > 0
                }
                errorMsg=""
                editable={false}
              />
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <label className="text-start text-sm font-bold">
                {t("dashboard.medicineImage")}
              </label>
              {imageToDisplay ? (
                <Image
                  src={imageToDisplay}
                  alt="medicine photo"
                  width={200}
                  height={400}
                  className="rounded-[14px] border mt-10"
                />
                
              ) : <p>{t("dashboard.noImageIsAvailableForThisMedicine")}</p>}
              {!medicineData.medication_photo && <p>{t("dashboard.thisImageWasAutomaticallySelectedBasedOn")}</p>}
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-row gap-5">
        <PetrolBtn
          text={t("dashboard.deleteMedicine")}
          onClick={() => setShowPopup(true)}
        />
      </div>
      {showPopup && <DeleteMedPopup id={medicineData.id} onClose={() => setShowPopup(false)}/>}
    </div>
  );
}
