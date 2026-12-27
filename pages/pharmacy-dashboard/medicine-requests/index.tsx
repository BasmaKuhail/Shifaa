import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import MedicineReq from "@/components/pharmacyDashboard/MedicineRequests/MedReq";
import { pharmacytNav } from "@/config/navigations";
import Head from "next/head";

export default function MedicineRequests(){
  const { t } = useTranslation("common");
    return(
        <>
        <Head>
          <title> {t("dashboard.medicineRequestsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.viewMedicineRequests")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={pharmacytNav}>
            <MedicineReq/>
        </DashboardLayout>
        </main>
        </>
    )
}