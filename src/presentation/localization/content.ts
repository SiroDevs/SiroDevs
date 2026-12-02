import type { LocaleCode } from "./types";

export const contentKeys = {
  heroIntroduction: "home.hero.introduction",
  aboutExperience: "home.about.experience",
  aboutBritam: "home.about.britam",
  aboutMobile: "home.about.mobile",
  aboutWeb: "home.about.web",
  aboutClosing: "home.about.closing",
} as const;

export type ContentKey = (typeof contentKeys)[keyof typeof contentKeys];
type ContentTranslations = Partial<Record<LocaleCode, Partial<Record<ContentKey, string>>>>;

export const contentTranslations: ContentTranslations = {
  ar: { [contentKeys.heroIntroduction]: "أنا مهندس تطوير برمجيات في نيروبي بخبرة طويلة في تحويل الأفكار إلى تطبيقات باستخدام Flutter وAndroid وiOS والواجهات الأمامية. طورت تطبيق المستشار المالي لشركة Britam من الصفر حتى إطلاقه على App Store وPlay Store، مما خفض تسجيل العملاء إلى تجربة رقمية بلا أوراق تستغرق ثلاث دقائق." },
  de: { [contentKeys.heroIntroduction]: "Ich bin Softwareentwicklungsingenieur in Nairobi und verwandle seit vielen Jahren Ideen in Apps mit Flutter, Android, iOS und Frontend-Technologien. Ich habe Britams Financial-Advisor-App von Grund auf bis zur Veröffentlichung im App Store und Play Store entwickelt und das Onboarding auf einen papierlosen Drei-Minuten-Prozess verkürzt." },
  es: { [contentKeys.heroIntroduction]: "Soy ingeniero de desarrollo de software en Nairobi y llevo muchos años convirtiendo ideas en aplicaciones con Flutter, Android, iOS y tecnologías frontend. Llevé la aplicación Financial Advisor de Britam desde cero hasta App Store y Play Store, reduciendo la incorporación de clientes a una experiencia sin papel de tres minutos." },
  fr: { [contentKeys.heroIntroduction]: "Je suis ingénieur en développement logiciel à Nairobi et je transforme depuis de nombreuses années des idées en applications avec Flutter, Android, iOS et des technologies front-end. J’ai mené l’application Financial Advisor de Britam de zéro jusqu’à l’App Store et au Play Store, ramenant l’intégration des clients à une expérience sans papier de trois minutes." },
  hi: { [contentKeys.heroIntroduction]: "मैं नैरोबी में स्थित एक सॉफ्टवेयर डेवलपमेंट इंजीनियर हूँ और कई वर्षों से Flutter, Android, iOS तथा फ्रंटएंड के माध्यम से विचारों को ऐप में बदल रहा हूँ। मैंने Britam के Financial Advisor ऐप को शुरुआत से App Store और Play Store तक पहुँचाया, जिससे ग्राहक ऑनबोर्डिंग तीन मिनट के कागज़रहित अनुभव तक सिमट गई।" },
  id: { [contentKeys.heroIntroduction]: "Saya adalah insinyur pengembangan perangkat lunak di Nairobi yang telah bertahun-tahun mewujudkan ide menjadi aplikasi dengan Flutter, Android, iOS, dan frontend. Saya membangun aplikasi Financial Advisor Britam dari nol hingga rilis di App Store dan Play Store, sehingga proses onboarding klien menjadi pengalaman tanpa kertas selama tiga menit." },
  it: { [contentKeys.heroIntroduction]: "Sono un ingegnere di sviluppo software a Nairobi e da molti anni trasformo idee in app con Flutter, Android, iOS e tecnologie front-end. Ho portato l’app Financial Advisor di Britam da zero fino all’App Store e al Play Store, riducendo l’onboarding dei clienti a un’esperienza senza carta di tre minuti." },
  ja: { [contentKeys.heroIntroduction]: "私はナイロビを拠点とするソフトウェア開発エンジニアで、長年にわたり Flutter、Android、iOS、フロントエンドでアイデアをアプリにしています。Britam の Financial Advisor アプリをゼロから App Store と Play Store の公開まで導き、顧客登録をペーパーレスの3分間の体験に短縮しました。" },
  ko: { [contentKeys.heroIntroduction]: "저는 나이로비에 기반을 둔 소프트웨어 개발 엔지니어로, 오랫동안 Flutter, Android, iOS 및 프론트엔드 기술로 아이디어를 앱으로 구현해 왔습니다. Britam의 Financial Advisor 앱을 처음부터 App Store와 Play Store 출시까지 이끌어 고객 등록을 3분의 종이 없는 경험으로 줄였습니다." },
  "pt-BR": { [contentKeys.heroIntroduction]: "Sou engenheiro de desenvolvimento de software em Nairóbi e há muitos anos transformo ideias em aplicativos com Flutter, Android, iOS e tecnologias de front-end. Levei o aplicativo Financial Advisor da Britam do zero à App Store e à Play Store, reduzindo a integração de clientes a uma experiência sem papel de três minutos." },
  ru: { [contentKeys.heroIntroduction]: "Я инженер по разработке программного обеспечения из Найроби и много лет превращаю идеи в приложения с помощью Flutter, Android, iOS и фронтенд-технологий. Я создал приложение Financial Advisor для Britam с нуля до публикации в App Store и Play Store, сократив подключение клиентов до безбумажного трёхминутного процесса." },
  sw: {
    [contentKeys.heroIntroduction]: "Mimi ni mhandisi wa maendeleo ya programu ninayeishi Nairobi, mwenye miaka mingi ya kugeuza mawazo kuwa programu kwa Flutter, Android, iOS na teknolojia za sehemu ya mbele. Nilijenga programu ya Financial Advisor ya Britam kutoka mwanzo hadi kutolewa kwenye App Store na Play Store, nikapunguza uandikishaji wa wateja hadi uzoefu wa kidijitali usio na karatasi wa dakika tatu.",
    [contentKeys.aboutExperience]: "Mimi ni mhandisi wa maendeleo ya programu mwenye zaidi ya miaka 7 ya uzoefu wa kuwasilisha programu za uzalishaji katika Android asilia (Kotlin), iOS asilia (Swift), Flutter, na React — kuanzia nyuma ya mfumo hadi simu na wavuti.",
    [contentKeys.aboutBritam]: "Britam, nilikuza programu ya Financial Advisor kutoka wazo hadi kutolewa moja kwa moja kwenye App Store na Play Store, kisha nikasaidia kutengeneza tovuti ya wasimamizi inayotumiwa na wakadiriaji kupitia maombi ya sera. Niliongoza mipango ya sprint na upangaji wa vipaumbele pamoja na timu za biashara. Kabla ya hapo, niliwasilisha majukwaa ya miamala midogo katika nchi nne za Afrika, nikafufua tovuti zilizokwama kwa muda mfupi, na kudumisha programu zangu mbili binafsi — kamusi ya Kiswahili na kitabu cha nyimbo za kanisa — kwa miaka mingi.",
    [contentKeys.aboutMobile]: "Ikiwa unatafuta mtu wa kutimiza wazo lako la programu, au kuokoa mradi wako unaokwama, mimi ndiye mtu wako. Natengeneza programu bora za simu kwa Flutter, Kotlin kwenye Android, au Swift kwenye iOS.",
    [contentKeys.aboutWeb]: "Kwa programu za kisasa za wavuti au maendeleo ya sehemu ya mbele, ninatoa suluhisho za haraka na zinazopanuka kwa Next.js, zikisaidiwa na Supabase kwa huduma za nyuma ya mfumo. Suluhisho kamili linapohitajika, Laravel ndiyo mfumo ninaoupenda kwa kujenga programu salama, za kuaminika na rahisi kutunza.",
    [contentKeys.aboutClosing]: "Iwe unaanza kutoka mwanzo, unaongeza vipengele vipya, au unarekebisha msimbo uliopo, ninaweza kusaidia kugeuza maono yako kuwa bidhaa iliyokamilika na tayari kwa uzalishaji.",
  },
  tr: { [contentKeys.heroIntroduction]: "Nairobi merkezli bir yazılım geliştirme mühendisiyim; uzun yıllardır Flutter, Android, iOS ve ön yüz teknolojileriyle fikirleri uygulamalara dönüştürüyorum. Britam’ın Financial Advisor uygulamasını sıfırdan App Store ve Play Store yayınlarına taşıdım; müşteri katılımını üç dakikalık, kâğıtsız bir deneyime indirdim." },
  vi: { [contentKeys.heroIntroduction]: "Tôi là kỹ sư phát triển phần mềm tại Nairobi, đã nhiều năm biến ý tưởng thành ứng dụng với Flutter, Android, iOS và công nghệ front-end. Tôi đã xây dựng ứng dụng Financial Advisor của Britam từ đầu đến khi phát hành trên App Store và Play Store, rút ngắn quy trình tiếp nhận khách hàng xuống còn ba phút không giấy tờ." },
  "zh-CN": { [contentKeys.heroIntroduction]: "我是一名驻扎在内罗毕的软件开发工程师，多年来使用 Flutter、Android、iOS 和前端技术将创意变成应用程序。我将 Britam 的 Financial Advisor 应用从零开发并上线 App Store 和 Play Store，将客户开户注册简化为三分钟的无纸化体验。" },
};
