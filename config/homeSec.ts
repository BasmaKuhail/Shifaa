import aidKit from "@/public/icons/aidKit"
import Pharm from "@/public/icons/pharm"
import contact from "@/public/icons/contact"

import med from "@/public/icons/med"
import brain from "@/public/icons/brain"
import time from "@/public/icons/time"


export const services =[
    {
        icon: aidKit,
        header: "طلب توفير ",
        text:'وفر وقتك وتجنب المشاوير غير الضرورية. إذا لم يكن دواؤك متاحًا، يمكنك طلبه عبر "شفاء"',
        link:"اطلب توفير الدواء",
        href:"/request-medication"
    }, {
        icon: Pharm,
        header: "ابجث عن الصيدليات",
        text:"اعثر على الصيدليات القريبة منك. واحصل بسهولة على معلومات الصيدلية التي تحتاجها",
        link:"صيدلياتنا",
        href:"/pharmacies"
    }, {
        icon: contact,
        header: "اتصل بنا",
        text:'هل لديك استفسار أو تحتاج إلى دعم؟ فريقنا متواجد لمساعدتك في أي وقت.',
        link:"اتصل بنا",
        href:"#contact"
    },
]


export const tipsArr =[
    {num: 1, title: "البحث بالاسم", text: "أدخل الاسم التجاري أو العلمي للدواء الذي تحتاجه."},
    {num: 2, title: "تصفية النتائج", text: "حدد بحثك حسب الموقع، الشكل الدوائي، السعر، وغيرها."},
    {num: 3, title: "قارن الأدوية", text: "قارن بين النتائج وتعرف على أقرب صيدلية يتوفر بها الدواء."},
    {num: 4, title: "اطلب توفير الدواء", text: " لم تجد ما تحتاجه؟ اطلب توفيره من الصيدليات المجاورة."},
]

export const featuresArr =[
    {logo:med, text: " ابحث عن الأدوية في أي صيدلية بقطاع غزة."},
    {logo:aidKit, text: "اطلب توفير الدواء من الصيدليات القريبة منك، وسنقوم بإبلاغك فور توفره."},
    {logo:time, text: "اعثر على الأدوية بسرعة، ودعك من عناء التنقل الطويل بين الصيدليات."},
]