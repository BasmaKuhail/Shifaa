import { useTranslation } from "next-i18next";
import ErrorContatiner from "@/components/errors/ErrorContainer";
import error403 from "@/public/images/errors/error403.png"
import Head from "next/head";


export default function ForbiddenPage() {
  const { t } = useTranslation("common");
  return (
    <>
        <Head>
          <title> {t("accountFlows.errorTitle")}</title>
          <meta
            name="description"
            content={t("accountFlows.forbiddenDesc")}
          />
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <main>
    <ErrorContatiner image={error403} title={t("accountFlows.sorry")} message={t("accountFlows.forbiddenMessage")}/>
    </main>
    </>

  );
}