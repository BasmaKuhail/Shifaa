import type { SvgIcon } from "@/components/home/Icon";
import DosageFormIcon0 from "@/public/icons/medForms/Cream Ointment Gel Eye Ointment Eye Gel ";
import DosageFormIcon1 from "@/public/icons/medForms/Eye Drops Contact Lens Solution";
import DosageFormIcon2 from "@/public/icons/medForms/Softgel Capsule";
import DosageFormIcon3 from "@/public/icons/medForms/Injection Prefilled Syringe ";
import DosageFormIcon4 from "@/public/icons/medForms/Syrup Oral Liquid ";
import DosageFormIcon5 from "@/public/icons/medForms/PowderGranules";
import DosageFormIcon6 from "@/public/icons/medForms/Suppository Vaginal Ovule";
import DosageFormIcon7 from "@/public/icons/medForms/Topical Solution Mouth wash ";
import DosageFormIcon8 from "@/public/icons/medForms/Oral Drops Ear Drops";
import DosageFormIcon9 from "@/public/icons/medForms/Nasal Drops ";
import DosageFormIcon10 from "@/public/icons/medForms/Nasal Spray";
import DosageFormIcon11 from "@/public/icons/medForms/Eye Drops ";
import DosageFormIcon12 from "@/public/icons/medForms/Topical Solution ";
import DosageFormIcon13 from "@/public/icons/medForms/Vaginal Tablet";
import DosageFormIcon14 from "@/public/icons/medForms/Capsule";
import DosageFormIcon15 from "@/public/icons/medForms/Ampoule";
import DosageFormIcon16 from "@/public/icons/medForms/Inhaler";
import DosageFormIcon17 from "@/public/icons/medForms/Infusion";
import DosageFormIcon18 from "@/public/icons/medForms/Intrauterine Device ";
import DosageFormIcon19 from "@/public/icons/medForms/Medical Gauze ";
import DosageFormIcon20 from "@/public/icons/medForms/Medical Implant ";
import DosageFormIcon21 from "@/public/icons/medForms/Lotion Shampoo ";
import DosageFormIcon22 from "@/public/icons/medForms/Lotion";
import DosageFormIcon23 from "@/public/icons/medForms/Lozenge";
import DosageFormIcon24 from "@/public/icons/medForms/Patch Plaster";
import DosageFormIcon25 from "@/public/icons/medForms/Sachet";
import DosageFormIcon26 from "@/public/icons/medForms/Spray Aerosol ";
import DosageFormIcon27 from "@/public/icons/medForms/Spray ";
import DosageFormIcon28 from "@/public/icons/medForms/Tablet";
import DosageFormIcon29 from "@/public/icons/medForms/Vial";
import DosageFormIcon30 from "@/public/icons/medForms/Emulsion";
import DosageFormIcon31 from "@/public/icons/medForms/Enema";
import DosageFormIcon32 from "@/public/icons/medForms/no image";

type DosageFormImageRule = {
  image: SvgIcon;
  matches: string[];
};

const dosageFormImageRules: DosageFormImageRule[] = [
  {
    image: DosageFormIcon0,
    matches: ["cream", "ointment", "eye gel", "gel"],
  },
  {
    image: DosageFormIcon1,
    matches: ["eye drops contact lens solution", "contact lens solution"],
  },
  {
    image: DosageFormIcon2,
    matches: ["softgel", "soft gel"],
  },
  {
    image: DosageFormIcon3,
    matches: ["injection", "prefilled syringe"],
  },
  {
    image: DosageFormIcon4,
    matches: ["syrup", "oral liquid"],
  },
  {
    image: DosageFormIcon5,
    matches: ["powder", "granule"],
  },
  {
    image: DosageFormIcon6,
    matches: ["suppository", "vaginal ovule", "ovule"],
  },
  {
    image: DosageFormIcon7,
    matches: ["topical solution mouth wash", "mouth wash"],
  },
  {
    image: DosageFormIcon8,
    matches: ["oral drop", "ear drop"],
  },
  {
    image: DosageFormIcon9,
    matches: ["nasal drop"],
  },
  {
    image: DosageFormIcon10,
    matches: ["nasal spray"],
  },
  {
    image: DosageFormIcon11,
    matches: ["eye drop"],
  },
  {
    image: DosageFormIcon12,
    matches: ["topical solution"],
  },
  {
    image: DosageFormIcon13,
    matches: ["vaginal tablet"],
  },
  {
    image: DosageFormIcon14,
    matches: ["capsule"],
  },
  {
    image: DosageFormIcon15,
    matches: ["ampoule", "ampule"],
  },
  {
    image: DosageFormIcon16,
    matches: ["inhaler"],
  },
  {
    image: DosageFormIcon17,
    matches: ["infusion"],
  },
  {
    image: DosageFormIcon18,
    matches: ["intrauterine device", "intra uterine device"],
  },
  {
    image: DosageFormIcon19,
    matches: ["medical gauze", "gauze"],
  },
  {
    image: DosageFormIcon20,
    matches: ["medical implant", "implant"],
  },
  {
    image: DosageFormIcon21,
    matches: ["lotion shampoo", "shampoo"],
  },
  {
    image: DosageFormIcon22,
    matches: ["lotion"],
  },
  {
    image: DosageFormIcon23,
    matches: ["lozenge"],
  },
  {
    image: DosageFormIcon24,
    matches: ["patch plaster", "plaster", "patch"],
  },
  {
    image: DosageFormIcon25,
    matches: ["sachet"],
  },
  {
    image: DosageFormIcon26,
    matches: ["spray aerosol", "aerosol"],
  },
  {
    image: DosageFormIcon27,
    matches: ["spray"],
  },
  {
    image: DosageFormIcon28,
    matches: ["tablet"],
  },
  {
    image: DosageFormIcon29,
    matches: ["vial"],
  },
  {
    image: DosageFormIcon30,
    matches: ["emulsion"],
  },
  {
    image: DosageFormIcon31,
    matches: ["enema"],
  },
];

const normalizeDosageForm = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const normalizedDosageFormImageRules = dosageFormImageRules.map((rule) => ({
  ...rule,
  matches: rule.matches.map(normalizeDosageForm),
}));

export const getDosageFormImage = (dosageForm?: string | null) => {
  const normalizedDosageForm = normalizeDosageForm(dosageForm ?? "");

  return (
    normalizedDosageFormImageRules.find(({ matches }) =>
      matches.some((match) => normalizedDosageForm.includes(match)),
    )?.image ?? DosageFormIcon32
  );
};
