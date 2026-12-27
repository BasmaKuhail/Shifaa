import { useTranslation } from "next-i18next";
import { IconImage as Image } from "@/components/home/Icon";
import PopupContainer from "../PopUpContainer";
import edit from "@/public/icons/phcyInfo/edit";
import Btn from "../Btn";

import deleteIcon from "@/public/icons/editProfile/delete"
import editUsers from "@/public/icons/editProfile/editUsers"
import Table from "../pharmacistsTable/Table";


export default function EditPopup ({ onClose, pharmacyName }: { onClose: () => void, pharmacyName:string}){
  const { t } = useTranslation("common");
    return(
        <PopupContainer onClose={onClose}>
            <div className="flex flex-col w-full gap-5">
                <div className="w-full flex flex-row items-center justify-between gap-2">
                    <div className="flex flex-row items-center gap-3">
                        <Image src={edit} alt="" />
                        <p className="text-24px font-bold flex flex-row items-center gap-2">
                        {t("dashboard.editPharmacyStaff")} 
                            <p className="underline">{pharmacyName}</p>
                        </p>
                    </div>
                    
                    <div className="flex flex-row items-center gap-3 ">
                        <Btn text={t("dashboard.delete")} icon={deleteIcon} onClick={() => {}}/>
                        <Btn text={t("dashboard.edit")} icon={editUsers} onClick={() => {}}/>
                    </div>
                </div>
                <Table onEdit={true}/>
            </div>
        </PopupContainer>
    )
}