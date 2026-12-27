import { useTranslation } from "next-i18next";
import Delete from "@/public/icons/admin/Delete"
import Eye from "@/public/icons/admin/Eye"
import { useState } from "react";
import { useRouter } from "next/router";
import Edit from "@/public/icons/admin/edit";
import DeleteMedPopup from "./DeletePopup";


export default function InteractMed({pharmId, id, name}: {pharmId: number | undefined, id: number, name: string|undefined}) {
  const { t } = useTranslation("common");
    const [showPopup, setShowPopup] = useState(false);
    const router = useRouter();

const handleViewMedicine = async (
  event: React.MouseEvent<HTMLButtonElement>,
) => {
  event.stopPropagation();

  if (!pharmId) {
    console.error("Cannot view medicine: pharmacy ID is missing");
    return;
  }

  await router.push(
    `/pharmacy-dashboard/my-medicines/${encodeURIComponent(String(id))}?pharmacy_id=${encodeURIComponent(String(pharmId))}`,
  );
};

const handleEditMedicine = async (
  event: React.MouseEvent<HTMLButtonElement>,
) => {
  event.stopPropagation();

  if (!pharmId) {
    console.error(
      "Cannot edit medicine: pharmacy ID is missing",
    );
    return;
  }

  await router.push(
    `/pharmacy-dashboard/my-medicines/edit-medicine-data/${encodeURIComponent(
      String(id),
    )}?pharmacy_id=${encodeURIComponent(
      String(pharmId),
    )}`,
  );
};
    return(
        <div className="w-full flex flex-row gap-3 items-center justify-start">
            <button
                type="button"
                title={t("dashboard.viewMedicineDetails")}
                onClick={handleViewMedicine}
                aria-label={t("dashboard.viewMedicineDetails")}
            >
                <Eye className="text-black-400 cursor-pointer"  aria-hidden="true"/>
            </button>

            <button
                type="button" 
                title={t("dashboard.editMedicine")} 
                aria-label={t("dashboard.editMedicine")}
                onClick={handleEditMedicine}
            >
                <Edit className={`text-black-400 w-5 h-5 cursor-pointer`}/>
            </button>

            <button
                type="button" 
                title={t("dashboard.deleteMedicine")} 
                aria-label={t("dashboard.deleteMedicine")}
                onClick={(e) => {e.stopPropagation(); setShowPopup(true); }}
            >
                <Delete className={`text-black-400 cursor-pointer`}/>
            </button>
            {showPopup   && <DeleteMedPopup id={id} onClose={() => setShowPopup(false)}/>}
        </div>
    )
}
