import { useTranslation } from "next-i18next";
import MedDetails from "@/components/pharmacyDashboard/Medicines/ViewMedDetails";
import { pharmacytNav } from "@/config/navigations";
import DashboardLayout from "@/layouts/DashboardLayout";
import Head from "next/head";

export default function MedicinesDetails() {
  const { t } = useTranslation("common");
    return(
        <>
            <Head>
                    <title>{t("dashboard.medicineDetailsShifaa")}</title>
                    <meta
                        name="description"
                        content={t("dashboard.viewDetailsOfMedicineInYourPharmacy")}
                    />
                    <meta name="robots" content="index, nofollow" />
            </Head>
            <main>
            <DashboardLayout sideNavArr={pharmacytNav}>
                <MedDetails/>
            </DashboardLayout>
            </main>
        </>
    )
}
