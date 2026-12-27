import { useTranslation } from "next-i18next";
import DashboardLayout from "@/layouts/DashboardLayout";
import { adminNav } from "@/config/navigations";
import RequestDetails from "@/components/adminDashboard/requests/RequestDetails";
import { useContext } from "react";
import { useRouter } from "next/router";
import { AdminRequestContext } from "@/contexts/AdminPharmacistsRequestsContext";
import Head from "next/head";
export default function RequestsPage() {
  const { t } = useTranslation("common");
    const { getRequestById } = useContext(AdminRequestContext);
    const { query } = useRouter();
    const id = typeof query.id === "string" ? query.id : "";
    return(
        <>
        <Head>
          <title>{t("dashboard.requestDetailsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.reviewPharmacistApplicationDetails")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={adminNav}>
            <RequestDetails request={getRequestById(Number(id))} type="pharmacist"/>
        </DashboardLayout>
        </main></>
    )
}
