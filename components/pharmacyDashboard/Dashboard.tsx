import { useTranslation } from "next-i18next";
export default function Dashboard() {
  const { t } = useTranslation("common");
    return (
        
            <div className=" ">
                <div className="mt-0">
                    <h1 className="text-3xl font-bold">{t("dashboard.welcomeToTheDashboard")}</h1>
                    <p className="text-lg text-gray-600">{t("dashboard.manageYourAccountAndViewYourActivity")}</p>
                </div>
                
            </div>
    );
}