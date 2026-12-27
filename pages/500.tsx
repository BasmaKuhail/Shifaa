import { useTranslation } from "next-i18next";
import ErrorContatiner from "@/components/errors/ErrorContainer";
import error500 from "@/public/images/errors/error500.png"
import Head from "next/head";


export default function NotFoundPage() {
  const { t } = useTranslation("common");
  return (
        <>
        <Head>
          <title> {t("accountFlows.errorTitle")}</title>
          <meta
            name="description"
            content={t("accountFlows.serverDesc")}
          />
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <main>
    <ErrorContatiner image={error500} title={t("accountFlows.serverError")} message={t("accountFlows.serverMessage")}/>
  </main></>
  );
}