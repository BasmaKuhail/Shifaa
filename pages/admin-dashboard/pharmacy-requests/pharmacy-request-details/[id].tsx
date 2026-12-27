import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import { adminNav } from "@/config/navigations";
import RequestDetails from "@/components/adminDashboard/requests/RequestDetails";
import { useContext } from "react";
import { useRouter } from "next/router";
import { AdminPharmacyRequestContext } from "@/contexts/AdminPharmcyRequestsContext";
import Head from "next/head";
export default function RequestsPage() {
  const { t } = useTranslation("common");
    const { getPharmRequestById } = useContext(AdminPharmacyRequestContext);
    const { query } = useRouter();
    const id = typeof query.id === "string" ? query.id : "";
    return(
        <>
        <Head>
          <title>{t("dashboard.requestDetailsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.reviewPharmacyApplicationDetails")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={adminNav}>
            <RequestDetails request={getPharmRequestById(Number(id))} type="pharmacy"/>
        </DashboardLayout>
        </main>
        </>
    )
}
