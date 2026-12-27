import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import { pharmacytNav } from "@/config/navigations";
import AddMed from "@/components/pharmacyDashboard/addMedicine/AddMed";
import Head from "next/head";
import EditMed from "@/components/pharmacyDashboard/EditMed/EditMed";

export default function EditMedicineIndex() {
  const { t } = useTranslation("common");
    return(
        <>
            <Head>
                    <title>{t("dashboard.editMedicineShifaa")}</title>
                    <meta
                        name="description"
                        content={t("dashboard.editMedicineInYourPharmacyInventory")}
                    />
                    <meta name="robots" content="index, nofollow" />
            </Head>
            <main>
            <DashboardLayout sideNavArr={pharmacytNav}>
                <EditMed/>
            </DashboardLayout>
            </main>
        </>
    )
}