import { getRegions, getSubRegions } from "@/services/regions";
import { Region } from "@/types/RegionType";
import { useEffect, useState } from "react";

export default function Regions({isRequired=true, regionId, setRegionId, subRegionId, setSubRegionId}: {isRequired?:boolean, regionId?: string, setRegionId: (id: string | undefined) => void, subRegionId?: string, setSubRegionId: (id: string | undefined) => void}) {
    const [regions, setRegions] = useState<Region[]>([]);
    const [subRegions, setSubRegions] = useState<Region[]>([]);
    const [subRegionsLoading, setSubRegionsLoading] = useState(Boolean(regionId));

    useEffect(() => {
        void getRegions().then(setRegions).catch((error) => {
            console.error("Failed to load regions", error);
        });
    }, []);

    useEffect(() => {
        if (!regionId) {
            return;
        }
        // Ignore a previous region's response if the selection changes while loading.
        let active = true;
        void getSubRegions(Number(regionId))
            .then((regions) => {
                if (active) setSubRegions(regions);
            })
            .catch((error) => console.error("Failed to load sub-regions", error))
            .finally(() => {
                if (active) setSubRegionsLoading(false);
            });
        return () => { active = false; };
    }, [regionId]);

    const handleRegionChange = (regionId: string) => {
        // A sub-region belongs to its previous parent, so clear it on region changes.
        setRegionId(regionId || undefined);
        setSubRegionId(undefined);
        setSubRegions([]);
        setSubRegionsLoading(Boolean(regionId));
    };
    const handleSubRegionChange = (sub_id:string) => {
        setSubRegionId(sub_id || undefined);
    }
    return (
        <>
            <div className="flex flex-col gap-2" dir="rtl">
                <nav className='flex gap-2 flex-row items-center'>
                    <label className="text-sm font-bold text-right">المنطقة الرئيسية</label>
                    {isRequired && <span className="text-red-500 text-btn">*</span>}
                    {!isRequired && <span className="text-gray-400 text-input">(اختياري)</span>}
                </nav>
                <select
                    value={regionId || ""}
                    onChange={(event) => handleRegionChange(event.target.value)}
                    className="border border-[#D1D1D1] rounded-inpt p-2 w-full text-right h-[52px] md:h-[45px] focus:outline-none focus:border-[#1A71F6]"
                >
                    <option value="">{!regions ? "جاري التحميل..." : "اختر المنطقة الرئيسية"}</option>
                    {regions.map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}
                </select>
            </div>
            <div className="flex flex-col gap-2" dir="rtl">
                <nav className='flex gap-2 flex-row items-center'>
                    <label className="text-sm font-bold text-right">المنطقة الفرعية</label>
                    {isRequired && <span className="text-red-500 text-btn">*</span>}
                    {!isRequired && <span className="text-gray-400 text-input">(اختياري)</span>}
                </nav>
                    <select
                        value={subRegionId || ""}
                        onChange={(event) => handleSubRegionChange(event.target.value)}
                        disabled={!regionId || subRegionsLoading}
                        className="border border-[#D1D1D1] rounded-inpt p-2 w-full text-right h-[52px] md:h-[45px] focus:outline-none focus:border-[#1A71F6] disabled:bg-gray-100"
                    >
                        <option value="">{subRegionsLoading ? "جاري التحميل..." : "اختر المنطقة الفرعية"}</option>
                            {subRegions.map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}
                    </select>
                </div>
        </>
    )
}
