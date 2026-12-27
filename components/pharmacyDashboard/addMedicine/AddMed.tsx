"use client";

import { useTranslation } from "next-i18next";

import Input from "@/components/register/input";
import EmptyPetrolBtn from "@/components/adminDashboard/requests/EpmtyPetrolBtn";
import Card from "../PharmacyInfo/CardContainer";
import PetrolBtn from "../PharmacyInfo/invitePopup/PetrolBtn";
import Dropdown from "./DropDownInput";
import AddImage from "./AddImage";

import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  addMedicine,
  getMedicines,
  Medicine,
} from "@/services/medication";

import { showAlert } from "@/components/alerts/AlertContainer";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";

import axios from "axios";

type MedicineFormData = {
  id: number;
  scientific_name: string;
  trade_name: string;
  dosage_form: string;
  strength: string;
  price: number | null;
  medication_photo: File | null;
  is_available: boolean;
};

type EditableMedicineField =
  | "trade_name"
  | "dosage_form"
  | "strength";

const initialMedicineData: MedicineFormData = {
  id: 0,
  scientific_name: "",
  trade_name: "",
  dosage_form: "",
  strength: "",
  price: null,
  medication_photo: null,
  is_available: false,
};

const SEARCH_DEBOUNCE_MS = 500;

export default function AddMed() {
  const { t } = useTranslation("common");
  const { pharmacy, loading } = useContext(PharmacyContext);

  const [medicines, setMedicines] = useState<Medicine[]>([]);

  const [selectedMedicine, setSelectedMedicine] =
    useState<Medicine | null>(null);

  const [selectedMedicineId, setSelectedMedicineId] =
    useState("");

  const [medicineData, setMedicineData] =
    useState<MedicineFormData>(initialMedicineData);

  const [searchQuery, setSearchQuery] = useState("");

  const [isLoadingMedicines, setIsLoadingMedicines] =
    useState(false);

  const [medicinesError, setMedicinesError] =
    useState("");

  const latestRequestIdRef = useRef(0);

  const fetchMedicines = useCallback(
    async (search: string) => {
      const requestId = ++latestRequestIdRef.current;

      setIsLoadingMedicines(true);
      setMedicinesError("");

      try {
        const response = await getMedicines({
          page: 1,
          perPage: 50,
          search,
        });

        if (
          requestId !== latestRequestIdRef.current
        ) {
          return;
        }

        setMedicines(response.data);
      } catch (error) {
        if (
          requestId !== latestRequestIdRef.current
        ) {
          return;
        }

        console.error(
          "Failed to load medicines:",
          error,
        );

        setMedicines([]);
        setMedicinesError("dashboard.couldNotLoadMedicines");

        showAlert({
          type: "Error",
          title: t("dashboard.error"),
          message: t("dashboard.couldNotLoadMedicines"),
        });
      } finally {
        if (
          requestId === latestRequestIdRef.current
        ) {
          setIsLoadingMedicines(false);
        }
      }
    },
    [t],
  );

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchMedicines(searchQuery);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchQuery, fetchMedicines]);

  const availableMedicines = useMemo(() => {
    if (!selectedMedicine) {
      return medicines;
    }

    const selectedMedicineExists =
      medicines.some(
        (medicine) =>
          medicine.id === selectedMedicine.id,
      );

    if (selectedMedicineExists) {
      return medicines;
    }

    return [selectedMedicine, ...medicines];
  }, [medicines, selectedMedicine]);

  const scientificNameOptions = useMemo(
    () =>
      availableMedicines.map((medicine) => ({
        label: [
          medicine.scientific_name,
          medicine.trade_name,
          medicine.strength,
          medicine.dosage_form,
        ]
          .filter(Boolean)
          .join(" - "),

        value: String(medicine.id),
      })),
    [availableMedicines],
  );

  const handleMedicineChange = (
    medicineId: string,
  ) => {
    const selected =
      availableMedicines.find(
        (medicine) =>
          String(medicine.id) === medicineId,
      ) ?? null;

    if (!selected) {
      setSelectedMedicineId("");
      setSelectedMedicine(null);
      setMedicineData(initialMedicineData);

      return;
    }

    setSelectedMedicineId(medicineId);
    setSelectedMedicine(selected);

    setMedicineData({
      id: selected.id,
      scientific_name:
        selected.scientific_name ?? "",
      trade_name: selected.trade_name ?? "",
      dosage_form: selected.dosage_form ?? "",
      strength: selected.strength ?? "",
      price: null,
      medication_photo: null,
      is_available: false,
    });
  };

  const handleFieldChange = (
    field: EditableMedicineField,
    value: string,
  ) => {
    setMedicineData((previousData) => ({
      ...previousData,
      [field]: value,
    }));
  };

  const createStringChangeHandler =
    (field: EditableMedicineField) =>
    (value: string | File | null) => {
      if (typeof value !== "string") {
        return;
      }

      handleFieldChange(field, value);
    };

  const handleReset = () => {
    latestRequestIdRef.current += 1;

    setSelectedMedicineId("");
    setSelectedMedicine(null);
    setMedicineData(initialMedicineData);
    setSearchQuery("");
    setMedicinesError("");

    void fetchMedicines("");
  };

  const handleSubmit = async () => {
    if (
      !medicineData.scientific_name.trim() ||
      !medicineData.trade_name.trim() ||
      !medicineData.dosage_form.trim() ||
      !medicineData.strength.trim()
    ) {
      showAlert({
        type: "Hint",
        title: t("dashboard.notice2"),
        message:
          t("dashboard.pleaseCompleteAllRequiredFields"),
      });

      return;
    }

    const globalMedicineId = Number(
      selectedMedicineId,
    );

    const price = Number(medicineData.price);

    if (
      !Number.isInteger(globalMedicineId) ||
      globalMedicineId <= 0
    ) {
      setMedicinesError("dashboard.pleaseSelectAMedicine");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      showAlert({
        type: "Hint",
        title: t("dashboard.notice2"),
        message: t("dashboard.thePriceMustBePositive"),
      });

      return;
    }

    if (loading || !pharmacy) {
      showAlert({
        type: "Error",
        title: t("dashboard.error"),
        message: t("dashboard.couldNotFindThePharmacy"),
      });

      return;
    }

    try {
      const response = await addMedicine({
        pharmacyId: pharmacy.id,
        medicine: {
          global_medicine_id:
            globalMedicineId,

          trade_name:
            medicineData.trade_name.trim(),

          dosage_form:
            medicineData.dosage_form.trim(),

          strength:
            medicineData.strength.trim(),

          price,

          medication_photo:
            medicineData.medication_photo,
        },
      });

      console.log(
        "Medicine added successfully:",
        response,
      );

      setSelectedMedicineId("");
      setSelectedMedicine(null);
      setMedicineData(initialMedicineData);
      setSearchQuery("");
      setMedicinesError("");

      showAlert({
        type: "Success",
        title: t("dashboard.success2"),
        message: t("dashboard.medicineAddedSuccessfully"),
      });
    } catch (error) {
      console.error(
        "Failed to add medicine:",
        error,
      );

      let errorMessage =
        t("dashboard.couldNotAddTheMedicine");

      if (axios.isAxiosError(error)) {
        console.error(
          "Validation response:",
          error.response?.data,
        );

        const responseData =
          error.response?.data as
            | {
                message?: string;
                errors?: Record<
                  string,
                  string[]
                >;
              }
            | undefined;

        const firstValidationError =
          responseData?.errors
            ? Object.values(
                responseData.errors,
              ).flat()[0]
            : undefined;

        errorMessage =
          firstValidationError ??
          responseData?.message ??
          errorMessage;
      }

      showAlert({
        type: "Error",
        title: t("dashboard.error2"),
        message: errorMessage,
      });
    }
  };

  return (
    <div
      
      className="mt-13 mb-40 flex w-full flex-col gap-10"
    >
      <p className="text-27px font-semibold">
        {t("dashboard.addMedicine")}
      </p>

      <Card title={t("dashboard.medicineInformation")}>
        <div className="flex w-full flex-col px-10">
          <div className="text-inpt text-black-500">
            <Dropdown
              label={t("dashboard.scientificName")}
              placeholder={t("dashboard.searchByScientificName")}
              value={selectedMedicineId}
              options={scientificNameOptions}
              onChange={handleMedicineChange}
              onSearchChange={setSearchQuery}
              isTrue={Boolean(
                selectedMedicineId,
              )}
              editable
              loading={isLoadingMedicines}
              errorMsg={medicinesError ? t(medicinesError) : ""}
              noResultsText={t("dashboard.noMatchingMedicines")}
            />

            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label={t("dashboard.brandName")}
                type="text"
                inputText={t("dashboard.brandName")}
                value={medicineData.trade_name}
                onChange={createStringChangeHandler(
                  "trade_name",
                )}
                isTrue={Boolean(
                  medicineData.trade_name,
                )}
                errorMsg=""
                editable={Boolean(
                  selectedMedicineId,
                )}
              />

              <Input
                label={t("dashboard.form")}
                type="text"
                inputText={t("dashboard.dosageForm")}
                value={
                  medicineData.dosage_form
                }
                onChange={createStringChangeHandler(
                  "dosage_form",
                )}
                isTrue={Boolean(
                  medicineData.dosage_form,
                )}
                errorMsg=""
                editable={Boolean(
                  selectedMedicineId,
                )}
              />

              <Input
                label={t("dashboard.strength")}
                type="text"
                inputText={t("dashboard.strength")}
                value={medicineData.strength}
                onChange={createStringChangeHandler(
                  "strength",
                )}
                isTrue={Boolean(
                  medicineData.strength,
                )}
                errorMsg=""
                editable={Boolean(
                  selectedMedicineId,
                )}
              />

              <Input
                label={t("dashboard.price")}
                type="number"
                inputText={t("dashboard.enterThePrice")}
                value={
                  medicineData.price !== null
                    ? String(
                        medicineData.price,
                      )
                    : ""
                }
                onChange={(value) => {
                  if (
                    typeof value !== "string"
                  ) {
                    return;
                  }

                  if (value === "") {
                    setMedicineData(
                      (previousData) => ({
                        ...previousData,
                        price: null,
                      }),
                    );

                    return;
                  }

                  const numericPrice =
                    Number(value);

                  setMedicineData(
                    (previousData) => ({
                      ...previousData,
                      price: Number.isFinite(
                        numericPrice,
                      )
                        ? numericPrice
                        : null,
                    }),
                  );
                }}
                isTrue={
                  medicineData.price !== null &&
                  medicineData.price > 0
                }
                editable={Boolean(
                  selectedMedicineId,
                )}
                errorMsg=""
              />
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <label className="text-start text-sm font-bold">
                {t("dashboard.medicineImageOptional")}
              </label>

              <p className="text-inpt text-black-500">
                {t("dashboard.supportedImageFormatsPngJpegAndJpg")}
              </p>

              <AddImage
                label={t("dashboard.image1")}
                onImageChange={(
                  file: File | null,
                ) => {
                  setMedicineData(
                    (previousData) => ({
                      ...previousData,
                      medication_photo: file,
                    }),
                  );
                }}
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-row gap-5">
        <PetrolBtn
          text={t("dashboard.add")}
          onClick={handleSubmit}
        />

        <EmptyPetrolBtn
          text={t("dashboard.cancel")}
          onClick={handleReset}
        />
      </div>
    </div>
  );
}
