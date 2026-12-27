"use client";

import { useTranslation } from "next-i18next";

import { useState } from "react";
import Card from "@/components/pharmacyDashboard/PharmacyInfo/CardContainer";
import Image from "next/image";
import Excel from "@/public/images/Excel.png";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import Excel2 from "@/public/icons/admin/excel"
import PetrolBtn from "@/components/pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import { importMed } from "@/services/admin";
import { showAlert } from "@/components/alerts/AlertContainer";
import axios from "axios";

export default function ImportMedicines(){
  const { t } = useTranslation("common");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);

    const getErrorMessage = (error: unknown): string => {
        const responseMessage = axios.isAxiosError(error) ? error.response?.data?.message : undefined;

        if (typeof responseMessage === "string") {
            return responseMessage;
        }

        if (responseMessage && typeof responseMessage === "object") {
            return Object.values(responseMessage)
            .flat()
            .map(String)
            .join("\n");
        }

        return error instanceof Error && error.message ? error.message : t("dashboard.somethingWentWrongPleaseTryAgainLater");
    };
    const handleSubmit = async() => {
        setLoading(true);
        if(!selectedFile){
            showAlert({
                type:"Hint",
                title:t("dashboard.notice"),
                message:t("dashboard.pleaseSelectAFile")

            })
            setLoading(false);
            return;
        }
        const allowedExtensions = [".xlsx", ".csv"];
        const fileName = selectedFile.name.toLowerCase();

        if (!allowedExtensions.some((extension) => fileName.endsWith(extension))) {
            showAlert({
                type: "Error",
                title: t("dashboard.invalidFile"),
                message: t("dashboard.pleaseSelectAnXlsxOrCsvFile"),
            });
            setLoading(false);
            return;
        }
        try{
            await importMed(selectedFile);
            showAlert({
                type:"Success",
                title:t("dashboard.success"),
                message: t("dashboard.fileUploadedSuccessfully")
            })
            setSelectedFile(null);
        }catch (error: unknown) {
            showAlert({
                type: "Error",
                title: t("dashboard.error"),
                message: getErrorMessage(error),
            });
        }finally{
            setLoading(false)
        }
    }

    return(
        <div className="mt-13 mb-40 flex w-full flex-col gap-10">
            <p className="text-27px font-semibold">
                {t("dashboard.importMedicines")}
            </p>
        
            <Card title={t("dashboard.addAnExcelFile")} scrollable>
                <div className="flex w-full flex-col gap-5">
                    <p className="text-input md:text-btn text-black-700">{t("dashboard.theFileMustFollowTheFormatShown")}</p>
                    <Image src={Excel} alt={t("dashboard.file")}/>
                    <div className="flex flex-row gap-1 items-center text-input md:text-btn">
                        <p className="text-black-500"> {t("dashboard.youCanAlsoDownloadAndFillIn")}</p>
                        <a href="/shifaaMeds.xlsx" download="shifaaMeds.xlsx" className="hover:underline text-blue-500 flex flexx-row gap-1">
                            {t("dashboard.downloadExcelTemplate")}
                            <ArrowDown/>
                        </a>
                    </div>

                    {/* upload file */}
                    <label
                        htmlFor="excel-upload"
                        className="w-fit group flex cursor-pointer flex-col items-center justify-center gap-3
                        rounded-inpt border-2 border-dashed border-blue-500 
                        bg-blue-70 px-6 py-7 text-center 
                        transition-colors hover:bg-blue-100"
                    >
                        <input
                            id="excel-upload"
                            type="file"
                            name="excel"
                            accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                            className="sr-only"
                        />

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black-10 transition-transform ">
                            {selectedFile ? (
                                <CheckCircle2 className="h-8 w-8 text-blue-500" aria-hidden="true" />
                            ) : (
                                <Excel2 className="h-8 w-8 text-blue-500" aria-hidden="true" />
                            )}
                        </div>

                        <span className="flex items-center gap-2 text-btn font-[500] text-blue-500">
                            {selectedFile ? selectedFile.name : t("dashboard.chooseAnExcelFileOrDragIt")}
                        </span>
                        <span className="text-inpt text-black-500">
                            {selectedFile ? t("dashboard.fileSelected") : t("dashboard.supportedFormatsXlsxAndCsv")}
                        </span>
                    </label>
                    
                </div>
                
            </Card>
            <PetrolBtn text={loading?t("dashboard.submitting") : t("dashboard.save")} onClick={handleSubmit}/>
        </div>
    )
}
