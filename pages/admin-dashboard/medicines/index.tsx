import { useTranslation } from "next-i18next";
import ImportMedicines from "@/components/adminDashboard/medicines/ImportMedicines";
import { adminNav } from "@/config/navigations";
import DashboardLayout from "@/layouts/DashboardLayout";
import Head from "next/head";

export default function MedicinesExcel(){
  const { t } = useTranslation("common");
    return(
        <>
            <Head>
                <title>{t("dashboard.importMedicinesShifaa")}</title>
                <meta
                    name="description"
                    content={t("dashboard.importMedicinesFromAnExcelFile")}
                />
                <meta name="robots" content="index, nofollow" />
            </Head>
            <main>
                <DashboardLayout sideNavArr={adminNav}>
                    <ImportMedicines/>
                </DashboardLayout>
            </main>
    </>
    )
}
