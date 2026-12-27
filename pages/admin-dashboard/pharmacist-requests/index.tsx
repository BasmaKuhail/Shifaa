import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import { adminNav } from "@/config/navigations";
import PharmacistRequests from "@/components/adminDashboard/requests/PharmacistRequests";
import Head from "next/head";

export default function RequestsPage() {
  const { t } = useTranslation("common");

    return(
        <>
        <Head>
          <title>{t("dashboard.pharmacistApplicationsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.reviewPharmacistApplications")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={adminNav}>
            <PharmacistRequests/>
        </DashboardLayout>
    </main>
    </>
    )
}