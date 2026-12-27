import { useTranslation } from "next-i18next";
import Breadcrumb from "@/components/Breadcrumb";
import PharmacistForm from "@/components/joinAsPharmacist/PharmacistForm";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import FormLayout from "@/layouts/FormsLayout";
import LandingLayout from "@/layouts/LandingLayout";
import Head from "next/head";
import { useEffect } from "react";

export default function JoinAsPharmacist() {
  const { t } = useTranslation("common");
    const { crumbs, setCrumbs } = useBreadcrumb()
      useEffect(() => {
        setCrumbs([
          { title: t("accountFlows.home"), link: "/" },
          { title: t("accountFlows.joinPharmacist"), link: "/switch-to-pharmacist" }
          ])
      }, [t, setCrumbs])
    return (
        <>
        <Head>
          <title>{t("accountFlows.pharmacistTitle")}</title>
          <meta
            name="description"
            content={t("accountFlows.pharmacistDescription")}
          />
          <meta name="robots" content="index, nofollow" />
        </Head>
        <main>
          <LandingLayout>
            <div className="flex flex-col w-full px-4 md:px-8 lg:px-20 xl:px-30 bg-blue-100">
              <div className="flex w-full mt-30 md:mt-60">
                <Breadcrumb breadcrumbArr={crumbs}/>
              </div>
            </div>
            <FormLayout>
              <PharmacistForm />
            </FormLayout>
          </LandingLayout>
        </main>
    </>
    );
}
