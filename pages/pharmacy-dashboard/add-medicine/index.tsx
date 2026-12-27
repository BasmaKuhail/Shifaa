import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import { pharmacytNav } from "@/config/navigations";
import AddMed from "@/components/pharmacyDashboard/addMedicine/AddMed";
import Head from "next/head";

export default function AddMedicineIndex() {
  const { t } = useTranslation("common");

    
    return(
        <>
        <Head>
          <title>{t("dashboard.addMedicineShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.addMedicineToYourPharmacyInventory")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={pharmacytNav}>
            <AddMed/>
        </DashboardLayout>
        </main>
        </>
    )
}