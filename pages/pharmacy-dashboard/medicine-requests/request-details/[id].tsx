import Breadcrumb from "@/components/Breadcrumb";
import ReqDetails from "@/components/pharmacyDashboard/MedicineRequests/ReqDetails";
import { pharmacytNav } from "@/config/navigations";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import DashboardLayout from "@/layouts/DashboardLayout";
import Head from "next/head";
import { useEffect } from "react";

export default function RequestIndex() {
  const { crumbs, setCrumbs } = useBreadcrumb()
    useEffect(() => {
      setCrumbs([
        { title: "الصفحة الرئيسية", link: "/" },
        { title: "طلبات الأدوية", link: "/pharmacy-dashboard/medicine-requests" },
        { title: "تفاصيل الطلب", link: "/pharmacy-dashboard/medicine-requests/request-details/[id]" },
      ])
        }, [])
    return(
        <>
        <Head>
          <title>تفاصيل الطلب | شفاء</title>
          <meta
            name="request details"
            content="تصفح تفاصيل الطلب."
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