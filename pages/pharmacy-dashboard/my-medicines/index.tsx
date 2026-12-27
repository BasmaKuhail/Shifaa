import { useTranslation } from "next-i18next";
import Medicines from "@/components/pharmacyDashboard/Medicines/Medicines";
import { pharmacytNav } from "@/config/navigations";
import DashboardLayout from "@/layouts/DashboardLayout";
import Head from "next/head";

export default function MedicinesIndex() {
  const { t } = useTranslation("common");
    return(
        <>
        <Head>
          <title>{t("dashboard.myMedicinesShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.viewYourPharmacyInventory")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={pharmacytNav}>
            <Medicines/>
        </DashboardLayout>
        </main></>
    )
}