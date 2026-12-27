import { useTranslation } from "next-i18next";
import Breadcrumb from "@/components/Breadcrumb";
import ReqDetails from "@/components/pharmacyDashboard/MedicineRequests/ReqDetails";
import { pharmacytNav } from "@/config/navigations";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import DashboardLayout from "@/layouts/DashboardLayout";
import Head from "next/head";
import { useEffect } from "react";

export default function RequestIndex() {
  const { t } = useTranslation("common");
  const { crumbs, setCrumbs } = useBreadcrumb()
    useEffect(() => {
      setCrumbs([
        { title: t("dashboard.home"), link: "/" },
        { title: t("dashboard.medicineRequests2"), link: "/pharmacy-dashboard/medicine-requests" },
        { title: t("dashboard.requestDetails"), link: "/pharmacy-dashboard/medicine-requests/request-details/[id]" },
      ])
        }, [t, setCrumbs])
    return(
        <>
        <Head>
          <title>{t("dashboard.requestDetailsShifaa")}</title>
          <meta
            name="request details"
            content={t("dashboard.viewRequestDetails2")}
          />
          <meta name="robots" content="unindex, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={pharmacytNav}>
            <div className="flex w-full mt-10 md:mt-20 mb-10 ">
              <Breadcrumb breadcrumbArr={crumbs}/>
            </div>
            <ReqDetails/>
        </DashboardLayout>
        </main></>
    )
}
