import { useTranslation } from "next-i18next";
import Input from "@/components/register/input";
import Btn from "./Btn";
import Card from "./CardContainer";
import editIcon from "@/public/icons/editProfile/edit"

export default function ContactInfo (){
  const { t } = useTranslation("common");
    return(
        <Card 
            title={t("dashboard.contactInformation")} 
            actions={
                <Btn text={t("dashboard.edit")} icon={editIcon} onClick={()=>{}}/>    
            }
        >
            <div className="flex flex-row w-full grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <Input label={t("dashboard.mobileNumber")} type="text" inputText={ ""} value={""} onChange={() => {}} isTrue={true}/>
                <Input label={t("dashboard.whatsappNumber")} type="text" inputText={ ""} value={""} onChange={() => {}} isTrue={true}/>
                <Input label={t("dashboard.address")} type="text" inputText={ ""} value={""} onChange={() => {}} isTrue={true}/>
            </div>
        </Card>
    )
}