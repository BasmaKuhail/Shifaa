import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import Requests from "@/components/adminDashboard/requests/PharmacistRequests";
import { adminNav } from "@/config/navigations";
import CreatePharmReq from "@/components/adminDashboard/requests/PharmacyRequests";
import Head from "next/head";

export default function RequestsPage() {
  const { t } = useTranslation("common");

    return(
        <>
        <Head>
          <title>{t("dashboard.pharmacyApplicationsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.reviewPharmacyApplications")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={adminNav}>
            <CreatePharmReq/>
        </DashboardLayout>
        </main>
        </>
    )
}