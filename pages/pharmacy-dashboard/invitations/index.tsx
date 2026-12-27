import { useTranslation } from "next-i18next";
import Invitations from "@/components/pharmacyDashboard/invitations/Invitations";
import DashboardLayout from "@/layouts/DashboardLayout";
import { pharmacytNav } from "@/config/navigations";
import Head from "next/head";

export default function InvitationsIndex() {
  const { t } = useTranslation("common");

    
    return(
        <>
        <Head>
          <title>{t("dashboard.manageInvitationsShifaa")}</title>
          <meta
            name="description"
            content={t("dashboard.manageInvitations")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
        <DashboardLayout sideNavArr={pharmacytNav}>
            <Invitations/>
        </DashboardLayout>
        </main></>
    )
}