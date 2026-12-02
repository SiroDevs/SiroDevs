import type { LocaleCode } from "../types";
import type { PrivacyPolicyCopy } from "./types";

export const globalPrivacyPolicies = {
  es: {
    backTo: "Volver a {appName}", title: "Política de privacidad", lastUpdated: "Última actualización",
    introduction: { heading: "Introducción", body: "Entendemos la importancia de la privacidad y estamos comprometidos con la protección de la información personal de nuestros usuarios. Esta política explica cómo recopilamos, usamos y protegemos la información cuando utiliza nuestras aplicaciones." },
    collection: { heading: "Recopilación y uso de información", body: "{appName} está diseñada para funcionar sin recopilar información personal. No necesita enviar información personal para usar la aplicación. Puede recopilar información técnica no personal, como el tipo de dispositivo y el sistema operativo, para mejorar su rendimiento." },
    sharing: { heading: "Intercambio de información", body: "No compartimos información personal con empresas, organizaciones o personas externas, ni la vendemos, intercambiamos o alquilamos. La aplicación está destinada a adultos. Si un menor la utiliza, no recopilamos intencionalmente su información personal y no podemos controlar la información que pudiera enviar." },
    security: { heading: "Seguridad de los datos", beforeLink: "Usamos medidas razonables para proteger la información personal que recopilamos. Sin embargo, no podemos garantizar que terceros no autorizados nunca accedan a ella. Si cree que su información personal se ha visto comprometida, contáctenos de inmediato en ", afterLink: "." },
    changes: { heading: "Cambios en la Política de privacidad", body: "Podemos actualizar o modificar esta política en cualquier momento sin previo aviso. Revísela periódicamente para mantenerse informado sobre cómo protegemos su información personal." },
    contact: { heading: "Contacto", beforeLink: "Si tiene preguntas sobre esta política o sobre asuntos de privacidad en nuestras aplicaciones o servicios, contáctenos directamente o mediante la página ", afterLink: " de este sitio." },
  },
  sw: {
    backTo: "Rudi kwenye {appName}", title: "Sera ya Faragha", lastUpdated: "Ilisasishwa mwisho",
    introduction: { heading: "Utangulizi", body: "Tunaelewa umuhimu wa faragha na tumejitolea kulinda maelezo binafsi ya watumiaji wetu. Sera hii inaeleza jinsi tunavyokusanya, kutumia na kulinda maelezo unapotumia programu zetu." },
    collection: { heading: "Ukusanyaji na matumizi ya maelezo", body: "{appName} imeundwa kufanya kazi bila kukusanya maelezo binafsi. Huhitaji kutuma maelezo binafsi ili kutumia programu. Inaweza kukusanya maelezo ya kiufundi yasiyo ya binafsi, kama aina ya kifaa na mfumo wa uendeshaji, ili kuboresha utendaji wa programu." },
    sharing: { heading: "Kushiriki maelezo", body: "Hatushiriki maelezo binafsi na kampuni, mashirika au watu wengine, wala hatauzi, kubadilishana au kukodisha maelezo hayo. Programu hii imekusudiwa watu wazima. Ikiwa mtoto mdogo ataitumia, hatukusanyi maelezo yake binafsi kwa kujua na hatuwezi kudhibiti maelezo anayoweza kutuma." },
    security: { heading: "Usalama wa data", beforeLink: "Tunatumia hatua zinazofaa kulinda maelezo binafsi tunayokusanya. Hata hivyo, hatuwezi kuhakikisha kwamba watu wengine wasioidhinishwa hawatayafikia kamwe. Ikiwa unaamini maelezo yako binafsi yameathiriwa, wasiliana nasi mara moja kupitia ", afterLink: "." },
    changes: { heading: "Mabadiliko kwenye Sera ya Faragha", body: "Tunaweza kusasisha au kurekebisha sera hii wakati wowote bila taarifa ya awali. Tafadhali ipitie mara kwa mara ili ujue jinsi tunavyolinda maelezo yako binafsi." },
    contact: { heading: "Mawasiliano", beforeLink: "Ikiwa una maswali kuhusu sera hii au masuala ya faragha katika programu au huduma zetu, wasiliana nasi moja kwa moja au kupitia ukurasa wa ", afterLink: " kwenye tovuti hii." },
  },
  tr: {
    backTo: "{appName} sayfasına dön", title: "Gizlilik Politikası", lastUpdated: "Son güncelleme",
    introduction: { heading: "Giriş", body: "Gizliliğin önemini biliyor ve kullanıcılarımızın kişisel bilgilerini korumaya kararlıyız. Bu politika, uygulamalarımızı kullanırken bilgileri nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklar." },
    collection: { heading: "Bilgi toplama ve kullanım", body: "{appName}, kişisel bilgi toplamadan çalışacak şekilde tasarlanmıştır. Uygulamayı kullanmak için kişisel bilgi göndermeniz gerekmez. Uygulama performansını iyileştirmek için cihaz türü ve işletim sistemi gibi kişisel olmayan teknik bilgiler toplayabilir." },
    sharing: { heading: "Bilgi paylaşımı", body: "Kişisel bilgileri üçüncü taraf şirketler, kuruluşlar veya kişilerle paylaşmayız; bunları satmaz, takas etmez veya kiralamayız. Uygulama yetişkinlere yöneliktir. Bir çocuk kullanırsa kişisel bilgilerini bilerek toplamayız ve gönderebileceği bilgileri kontrol edemeyiz." },
    security: { heading: "Veri güvenliği", beforeLink: "Topladığımız kişisel bilgileri korumak için makul önlemler alırız. Ancak yetkisiz üçüncü tarafların bunlara asla erişemeyeceğini garanti edemeyiz. Kişisel bilgilerinizin tehlikeye girdiğine inanıyorsanız, hemen şu adresten bize ulaşın: ", afterLink: "." },
    changes: { heading: "Gizlilik Politikasındaki değişiklikler", body: "Bu politikayı önceden bildirimde bulunmadan istediğimiz zaman güncelleyebilir veya değiştirebiliriz. Kişisel bilgilerinizi nasıl koruduğumuzu öğrenmek için düzenli olarak inceleyin." },
    contact: { heading: "İletişim", beforeLink: "Bu politika veya uygulamalarımız ve hizmetlerimizdeki gizlilik konuları hakkında sorularınız varsa, doğrudan ya da bu sitedeki ", afterLink: " sayfası üzerinden bize ulaşın." },
  },
} satisfies Partial<Record<LocaleCode, PrivacyPolicyCopy>>;
