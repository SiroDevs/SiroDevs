import type { LocaleCode } from "../types";
import type { PrivacyPolicyCopy } from "./types";

export const asianPrivacyPolicies = {
  hi: {
    backTo: "{appName} पर वापस जाएँ", title: "गोपनीयता नीति", lastUpdated: "अंतिम अपडेट",
    introduction: { heading: "परिचय", body: "हम गोपनीयता के महत्व को समझते हैं और अपने उपयोगकर्ताओं की व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध हैं। यह गोपनीयता नीति बताती है कि हमारे ऐप्स का उपयोग करते समय हम जानकारी कैसे एकत्र, उपयोग और सुरक्षित करते हैं।" },
    collection: { heading: "जानकारी एकत्र करना और उपयोग", body: "{appName} को व्यक्तिगत जानकारी एकत्र किए बिना काम करने के लिए बनाया गया है। ऐप इस्तेमाल करने के लिए आपको व्यक्तिगत जानकारी देने की आवश्यकता नहीं है। प्रदर्शन सुधारने के लिए यह गैर-व्यक्तिगत तकनीकी जानकारी, जैसे डिवाइस प्रकार और ऑपरेटिंग सिस्टम, एकत्र कर सकता है।" },
    sharing: { heading: "जानकारी साझा करना", body: "हम व्यक्तिगत जानकारी को किसी तृतीय-पक्ष कंपनी, संगठन या व्यक्ति के साथ साझा नहीं करते और न ही उसे बेचते, व्यापार करते या किराए पर देते हैं। ऐप वयस्कों के लिए है। यदि कोई नाबालिग इसका उपयोग करता है, तो हम जानबूझकर उसकी व्यक्तिगत जानकारी एकत्र नहीं करते और उसके द्वारा भेजी गई जानकारी को नियंत्रित नहीं कर सकते।" },
    security: { heading: "डेटा सुरक्षा", beforeLink: "हम एकत्र की गई व्यक्तिगत जानकारी की सुरक्षा के लिए उचित उपाय करते हैं। हालांकि, हम यह गारंटी नहीं दे सकते कि अनधिकृत तृतीय पक्ष कभी उस तक नहीं पहुँचेंगे। यदि आपको लगता है कि आपकी व्यक्तिगत जानकारी से समझौता हुआ है, तो तुरंत हमसे इस पते पर संपर्क करें: ", afterLink: "." },
    changes: { heading: "गोपनीयता नीति में बदलाव", body: "हम इस गोपनीयता नीति को बिना पूर्व सूचना के किसी भी समय अपडेट या संशोधित कर सकते हैं। अपनी व्यक्तिगत जानकारी की सुरक्षा के बारे में जानकारी रखने के लिए इसे समय-समय पर देखें।" },
    contact: { heading: "संपर्क", beforeLink: "यदि इस नीति या हमारे ऐप्स अथवा सेवाओं में गोपनीयता के बारे में आपके प्रश्न हैं, तो हमसे सीधे या इस साइट के ", afterLink: " पृष्ठ के माध्यम से संपर्क करें।" },
  },
  id: {
    backTo: "Kembali ke {appName}", title: "Kebijakan Privasi", lastUpdated: "Terakhir diperbarui",
    introduction: { heading: "Pendahuluan", body: "Kami memahami pentingnya privasi dan berkomitmen melindungi informasi pribadi pengguna kami. Kebijakan ini menjelaskan cara kami mengumpulkan, menggunakan, dan melindungi informasi saat Anda menggunakan aplikasi kami." },
    collection: { heading: "Pengumpulan dan penggunaan informasi", body: "{appName} dirancang untuk bekerja tanpa mengumpulkan informasi pribadi. Anda tidak perlu mengirimkan informasi pribadi untuk menggunakan aplikasi. Aplikasi dapat mengumpulkan informasi teknis nonpribadi, seperti jenis perangkat dan sistem operasi, untuk meningkatkan kinerja aplikasi." },
    sharing: { heading: "Pembagian informasi", body: "Kami tidak membagikan informasi pribadi kepada perusahaan, organisasi, atau individu pihak ketiga, dan kami tidak menjual, memperdagangkan, atau menyewakan informasi tersebut. Aplikasi ini ditujukan untuk orang dewasa. Jika digunakan oleh anak di bawah umur, kami tidak dengan sengaja mengumpulkan informasi pribadi mereka dan tidak dapat mengendalikan informasi yang mungkin mereka kirimkan." },
    security: { heading: "Keamanan data", beforeLink: "Kami menggunakan langkah-langkah yang wajar untuk melindungi informasi pribadi yang kami kumpulkan. Namun, kami tidak dapat menjamin pihak ketiga yang tidak berwenang tidak akan pernah mengaksesnya. Jika Anda yakin informasi pribadi Anda telah disusupi, segera hubungi kami di ", afterLink: "." },
    changes: { heading: "Perubahan Kebijakan Privasi", body: "Kami dapat memperbarui atau mengubah kebijakan ini kapan saja tanpa pemberitahuan sebelumnya. Tinjau secara berkala untuk tetap mengetahui cara kami melindungi informasi pribadi Anda." },
    contact: { heading: "Kontak", beforeLink: "Jika Anda memiliki pertanyaan tentang kebijakan ini atau masalah privasi dalam aplikasi atau layanan kami, hubungi kami langsung atau melalui halaman ", afterLink: " di situs ini." },
  },
  ja: {
    backTo: "{appName} に戻る", title: "プライバシーポリシー", lastUpdated: "最終更新日",
    introduction: { heading: "はじめに", body: "当社はプライバシーの重要性を理解し、利用者の個人情報を保護することに努めています。本ポリシーは、当社のアプリを利用する際に情報をどのように収集、利用、保護するかを説明します。" },
    collection: { heading: "情報の収集と利用", body: "{appName} は個人情報を収集せずに動作するよう設計されています。アプリの利用に個人情報の提出は必要ありません。アプリの性能向上のため、端末の種類やオペレーティングシステムなど、個人を特定しない技術情報を収集する場合があります。" },
    sharing: { heading: "情報の共有", body: "当社は個人情報を第三者の企業、団体、個人と共有せず、販売、取引、貸与もしません。このアプリは成人向けです。未成年者が利用した場合、当社はその個人情報を意図的に収集せず、送信された情報を管理することもできません。" },
    security: { heading: "データセキュリティ", beforeLink: "当社は収集した個人情報を保護するために合理的な措置を講じます。ただし、権限のない第三者が決してアクセスしないことを保証するものではありません。個人情報が侵害されたと思われる場合は、直ちに ", afterLink: " までご連絡ください。" },
    changes: { heading: "プライバシーポリシーの変更", body: "当社は事前の通知なく、いつでも本ポリシーを更新または変更することがあります。個人情報の保護方法について知るため、定期的にご確認ください。" },
    contact: { heading: "お問い合わせ", beforeLink: "本ポリシーまたは当社のアプリやサービスにおけるプライバシーについてご質問がある場合は、直接、またはこのサイトの ", afterLink: " ページからご連絡ください。" },
  },
  ko: {
    backTo: "{appName}(으)로 돌아가기", title: "개인정보 처리방침", lastUpdated: "최종 업데이트",
    introduction: { heading: "소개", body: "당사는 개인정보의 중요성을 이해하며 사용자의 개인정보를 보호하기 위해 노력합니다. 이 개인정보 처리방침은 당사의 앱을 사용할 때 정보를 수집, 이용, 보호하는 방식을 설명합니다." },
    collection: { heading: "정보 수집 및 이용", body: "{appName}은 개인정보를 수집하지 않고 작동하도록 설계되었습니다. 앱을 사용하기 위해 개인정보를 제출할 필요가 없습니다. 앱 성능 향상을 위해 기기 유형 및 운영체제와 같은 비개인 기술 정보를 수집할 수 있습니다." },
    sharing: { heading: "정보 공유", body: "당사는 개인정보를 제3자 회사, 조직 또는 개인과 공유하지 않으며, 판매, 거래 또는 대여하지 않습니다. 이 앱은 성인용입니다. 미성년자가 사용하는 경우에도 당사는 고의로 개인정보를 수집하지 않으며, 그들이 제출할 수 있는 정보를 통제할 수 없습니다." },
    security: { heading: "데이터 보안", beforeLink: "당사는 수집한 개인정보를 보호하기 위해 합리적인 조치를 취합니다. 그러나 권한 없는 제3자가 절대 접근하지 못한다고 보장할 수는 없습니다. 개인정보가 침해되었다고 생각되면 즉시 다음으로 연락해 주세요: ", afterLink: "." },
    changes: { heading: "개인정보 처리방침 변경", body: "당사는 사전 통지 없이 언제든지 이 방침을 업데이트하거나 수정할 수 있습니다. 개인정보 보호 방법을 확인하려면 정기적으로 검토해 주세요." },
    contact: { heading: "문의", beforeLink: "이 방침 또는 당사 앱과 서비스의 개인정보 보호에 관한 질문이 있으면 직접 문의하거나 이 사이트의 ", afterLink: " 페이지를 통해 연락해 주세요." },
  },
  vi: {
    backTo: "Quay lại {appName}", title: "Chính sách quyền riêng tư", lastUpdated: "Cập nhật lần cuối",
    introduction: { heading: "Giới thiệu", body: "Chúng tôi hiểu tầm quan trọng của quyền riêng tư và cam kết bảo vệ thông tin cá nhân của người dùng. Chính sách này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin khi bạn dùng các ứng dụng của chúng tôi." },
    collection: { heading: "Thu thập và sử dụng thông tin", body: "{appName} được thiết kế để hoạt động mà không thu thập thông tin cá nhân. Bạn không cần gửi thông tin cá nhân để sử dụng ứng dụng. Ứng dụng có thể thu thập thông tin kỹ thuật phi cá nhân, như loại thiết bị và hệ điều hành, để cải thiện hiệu năng." },
    sharing: { heading: "Chia sẻ thông tin", body: "Chúng tôi không chia sẻ thông tin cá nhân với công ty, tổ chức hoặc cá nhân bên thứ ba, cũng không bán, trao đổi hoặc cho thuê thông tin đó. Ứng dụng dành cho người lớn. Nếu trẻ vị thành niên sử dụng, chúng tôi không cố ý thu thập thông tin cá nhân của các em và không thể kiểm soát thông tin các em có thể gửi." },
    security: { heading: "Bảo mật dữ liệu", beforeLink: "Chúng tôi áp dụng các biện pháp hợp lý để bảo vệ thông tin cá nhân thu thập được. Tuy nhiên, chúng tôi không thể bảo đảm bên thứ ba trái phép sẽ không bao giờ truy cập được. Nếu bạn cho rằng thông tin cá nhân của mình đã bị xâm phạm, hãy liên hệ ngay với chúng tôi tại ", afterLink: "." },
    changes: { heading: "Thay đổi Chính sách quyền riêng tư", body: "Chúng tôi có thể cập nhật hoặc sửa đổi chính sách này bất cứ lúc nào mà không cần thông báo trước. Vui lòng xem lại định kỳ để biết cách chúng tôi bảo vệ thông tin cá nhân của bạn." },
    contact: { heading: "Liên hệ", beforeLink: "Nếu bạn có câu hỏi về chính sách này hoặc quyền riêng tư trong ứng dụng hay dịch vụ của chúng tôi, hãy liên hệ trực tiếp hoặc qua trang ", afterLink: " trên trang web này." },
  },
  "zh-CN": {
    backTo: "返回 {appName}", title: "隐私政策", lastUpdated: "最后更新",
    introduction: { heading: "简介", body: "我们理解隐私的重要性，并致力于保护用户的个人信息。本隐私政策说明您使用我们的应用时，我们如何收集、使用和保护信息。" },
    collection: { heading: "信息收集和使用", body: "{appName} 的设计无需收集个人信息即可运行。您无需提交个人信息即可使用本应用。为改善应用性能，它可能收集设备类型、操作系统等非个人技术信息。" },
    sharing: { heading: "信息共享", body: "我们不会与第三方公司、组织或个人共享个人信息，也不会出售、交易或出租此类信息。本应用面向成人。如果未成年人使用本应用，我们不会故意收集其个人信息，也无法控制他们可能提交的信息。" },
    security: { heading: "数据安全", beforeLink: "我们采取合理措施保护所收集的个人信息。但是，我们无法保证未经授权的第三方永远不会访问这些信息。如果您认为个人信息已泄露，请立即通过以下方式联系我们：", afterLink: "。" },
    changes: { heading: "隐私政策的变更", body: "我们可能随时更新或修改本隐私政策，恕不另行通知。请定期查阅，了解我们如何保护您的个人信息。" },
    contact: { heading: "联系我们", beforeLink: "如果您对本政策或我们的应用、服务中的隐私问题有疑问，请直接联系我们，或通过本网站的 ", afterLink: " 页面联系我们。" },
  },
} satisfies Partial<Record<LocaleCode, PrivacyPolicyCopy>>;
