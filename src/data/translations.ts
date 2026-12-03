import type { LanguageCode, RiskLevel, SampleMessage } from '../types/scam';

export interface ScamPatternGuideItem {
  id: string;
  title: string;
  exampleTag: string;
  watchOutFor: string;
  safeHabit: string;
  sampleId: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  permissionLevel: string;
  description: string;
  safeguard: string;
}

export interface UITranslations {
  brandName: string;
  nav: {
    analyzer: string;
    scamGuide: string;
    privacy: string;
    androidPlan: string;
    helplineCta: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    privacyNote: string;
  };
  input: {
    languageLabel: string;
    modeText: string;
    modeScreenshot: string;
    textLabel: string;
    textPlaceholder: string;
    charCountSuffix: string;
    maskToggleLabel: string;
    maskToggleHint: string;
    uploadTitle: string;
    uploadSubtitle: string;
    uploadButton: string;
    removeImage: string;
    changeImage: string;
    optionalCaptionLabel: string;
    optionalCaptionPlaceholder: string;
    samplesHeading: string;
    analyzeButton: string;
    analyzingButton: string;
    clearButton: string;
    validationEmptyText: string;
    validationNoImage: string;
    validationInvalidFile: string;
    validationFileTooLarge: string;
  };
  verdict: {
    emptyTitle: string;
    emptySubtitle: string;
    emptySteps: [string, string, string];
    loadingTitle: string;
    loadingSubtitle: string;
    errorTitle: string;
    retryButton: string;
    riskLabels: Record<RiskLevel, string>;
    riskDescriptions: Record<RiskLevel, string>;
    categoryLabel: string;
    extractedTextLabel: string;
    redFlagsHeading: string;
    cautionNotesHeading: string;
    noRedFlagsNote: string;
    recommendationsHeading: string;
    legitimateHeading: string;
    translateBannerText: string;
    translateButton: string;
    checkAnotherButton: string;
    reportCybercrimeButton: string;
    privacyFooterNote: string;
  };
  scamGuide: {
    heading: string;
    subheading: string;
    watchOutLabel: string;
    safeHabitLabel: string;
    trySampleLabel: string;
    items: ScamPatternGuideItem[];
  };
  privacySection: {
    heading: string;
    subheading: string;
    pillars: Array<{
      title: string;
      detail: string;
    }>;
  };
  androidSection: {
    heading: string;
    subheading: string;
    policyNote: string;
    steps: RoadmapStep[];
  };
  emergencyModal: {
    title: string;
    subtitle: string;
    closeLabel: string;
    helplineTitle: string;
    helplineNumber: string;
    helplineDesc: string;
    portalTitle: string;
    portalUrl: string;
    portalDesc: string;
    chakshuTitle: string;
    chakshuDesc: string;
    checklistHeading: string;
    checklist: string[];
  };
  footer: {
    tagline: string;
    disclaimer: string;
    helplineShort: string;
  };
  samples: SampleMessage[];
}

export const LANGUAGE_OPTIONS: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    brandName: 'ScamLens AI',
    nav: {
      analyzer: 'Analyzer',
      scamGuide: 'Common Scams',
      privacy: 'Privacy',
      androidPlan: 'Android Plan',
      helplineCta: 'Helpline 1930',
    },
    hero: {
      kicker: 'Free Indian Digital Safety Checker · English · हिन्दी · मराठी',
      title: 'Check suspicious messages before you click or pay.',
      subtitle:
        'Paste any SMS, WhatsApp forward, or upload a screenshot. ScamLens AI explains hidden scam tactics in plain language with zero login and zero stored history.',
      privacyNote: 'No login required · Nothing you paste or upload is saved',
    },
    input: {
      languageLabel: 'Output language',
      modeText: 'Paste Message',
      modeScreenshot: 'Upload Screenshot',
      textLabel: 'Suspicious SMS or WhatsApp text',
      textPlaceholder:
        'Example: Dear Customer, your SBI YONO account will be blocked today. Update PAN KYC immediately at http://sbi-kyc-update.xyz...',
      charCountSuffix: 'characters',
      maskToggleLabel: 'Hide phone numbers, 12-digit IDs & card numbers before checking',
      maskToggleHint: 'Masked locally on your device before sending.',
      uploadTitle: 'Drop a message screenshot here',
      uploadSubtitle: 'PNG, JPG, or WebP up to 5 MB. Works with SMS, WhatsApp, and payment screen captures.',
      uploadButton: 'Choose Screenshot',
      removeImage: 'Remove',
      changeImage: 'Replace',
      optionalCaptionLabel: 'Optional extra context (e.g., who sent this)',
      optionalCaptionPlaceholder: 'Example: Received from an unknown mobile number claiming to be electricity office',
      samplesHeading: 'Try a realistic Indian example:',
      analyzeButton: 'Check Message',
      analyzingButton: 'Checking message...',
      clearButton: 'Clear',
      validationEmptyText: 'Please paste a message or pick one of the sample messages below.',
      validationNoImage: 'Please choose a PNG, JPG, or WebP screenshot to check.',
      validationInvalidFile: 'Please select a valid PNG, JPG, or WebP image file.',
      validationFileTooLarge: 'This image is larger than 5 MB. Please crop or choose a smaller screenshot.',
    },
    verdict: {
      emptyTitle: 'Ready to inspect a suspicious message',
      emptySubtitle:
        'Paste any SMS or upload a screenshot on the left. You will get a calm, plain-language breakdown in seconds.',
      emptySteps: [
        'Paste text or upload a screenshot in English, Hindi, Marathi, or Hinglish.',
        'See whether the risk is Low, Medium, or High with clear red flags.',
        'Follow practical next steps—nothing is saved once you clear or leave.',
      ],
      loadingTitle: 'Inspecting message for scam indicators',
      loadingSubtitle:
        'Checking links, urgency threats, impersonation cues, and financial traps...',
      errorTitle: 'Could not complete the check',
      retryButton: 'Try Again',
      riskLabels: {
        LOW: 'Low Risk',
        MEDIUM: 'Medium Risk',
        HIGH: 'High Risk',
      },
      riskDescriptions: {
        LOW: 'No major scam tactics detected, though always verify unexpected requests.',
        MEDIUM: 'Contains unverified claims or caution signals. Verify independently before acting.',
        HIGH: 'Strong signs of a scam. Do not click links, share OTPs, or send money.',
      },
      categoryLabel: 'Detected pattern',
      extractedTextLabel: 'Text read from screenshot',
      redFlagsHeading: 'Why this looks suspicious',
      cautionNotesHeading: 'Things to double-check',
      noRedFlagsNote: 'No strong deceptive patterns were detected in this message.',
      recommendationsHeading: 'What to do next',
      legitimateHeading: 'Why this looks safe',
      translateBannerText: 'You switched the interface language. Re-check this message in English?',
      translateButton: 'Update Verdict to English',
      checkAnotherButton: 'Check Another Message',
      reportCybercrimeButton: 'Report / Helpline 1930',
      privacyFooterNote: 'Processed transiently in memory · Not stored in any database',
    },
    scamGuide: {
      heading: 'Common Indian scam patterns to recognize',
      subheading:
        'Most digital frauds rely on fear, artificial deadlines, or surprise rewards. Click any pattern to test a realistic example in the analyzer.',
      watchOutLabel: 'Watch out for',
      safeHabitLabel: 'Safe habit',
      trySampleLabel: 'Load example in analyzer',
      items: [
        {
          id: 'kyc',
          title: 'Fake Bank KYC & Account Suspension',
          exampleTag: 'Impersonation · Phishing',
          watchOutFor:
            'Urgent threats that your bank account, PAN, or netbanking will be blocked today unless you tap a shortened or misspelled link.',
          safeHabit:
            'Banks never ask for KYC updates via bit.ly links or personal WhatsApp messages. Open your official bank app directly.',
          sampleId: 'bank-kyc',
        },
        {
          id: 'electricity',
          title: 'Electricity Bill Disconnection Tonight',
          exampleTag: 'Urgency Threat · Remote Access',
          watchOutFor:
            'Messages claiming power will be cut at 9:30 PM because last month’s bill failed, asking you to call a 10-digit personal mobile number.',
          safeHabit:
            'Never install screen-sharing apps (AnyDesk, TeamViewer) or APK files sent on WhatsApp. Check your bill inside your official DISCOM app.',
          sampleId: 'electricity-bill',
        },
        {
          id: 'upi',
          title: 'UPI Cashback & Collect Request Traps',
          exampleTag: 'Financial Fraud · UPI PIN',
          watchOutFor:
            'Strangers claiming they sent you a refund or cashback and asking you to scan a QR code or enter your UPI PIN to “receive” money.',
          safeHabit:
            'You NEVER need to enter your UPI PIN or scan a QR code to receive money. Entering a PIN always deducts money from your account.',
          sampleId: 'upi-cashback',
        },
        {
          id: 'prize',
          title: 'Fake Lottery, KBC & Subsidy Prizes',
          exampleTag: 'Fake Prize · Advance Fee',
          watchOutFor:
            'Surprise announcements that you won ₹25 lakh or a government bonus, followed by requests for a small registration or GST fee.',
          safeHabit:
            'Legitimate prizes and government schemes never ask winners to transfer processing fees to personal accounts or UPI IDs.',
          sampleId: 'fake-prize',
        },
      ],
    },
    privacySection: {
      heading: 'Built for privacy from day one',
      subheading:
        'Suspicious messages can accidentally include phone numbers or personal details. ScamLens AI is engineered so you can verify messages without leaving a trail.',
      pillars: [
        {
          title: 'Zero login & zero stored history',
          detail:
            'There are no user accounts, no scan history databases, and no server logs archiving the SMS text or screenshots you check.',
        },
        {
          title: 'Transient in-memory inspection',
          detail:
            'Your message passes through a secure server proxy to Google Gemini for real-time pattern analysis and is immediately discarded from memory.',
        },
        {
          title: 'Optional on-device number masking',
          detail:
            'Before sending text, you can mask 10-digit mobile numbers and 12-digit numeric IDs directly in your browser so private digits never leave your device.',
        },
      ],
    },
    androidSection: {
      heading: 'Android roadmap: permission-based SMS protection',
      subheading:
        'To stay realistic for a student hackathon, ScamLens AI launches first as an accessible mobile-ready web app, followed by a privacy-first Android rollout.',
      policyNote:
        'Aligned with Google Play Restricted SMS Permissions policy and India DPDP Act 2023 consent principles.',
      steps: [
        {
          phase: 'Phase 1',
          title: 'Share Sheet Screening',
          permissionLevel: 'Zero SMS permissions required',
          description:
            'Installable Android app that appears in the system Share menu—users tap Share directly on any WhatsApp or SMS screenshot to inspect it in one tap.',
          safeguard: 'Only user-selected messages are inspected; no background reading.',
        },
        {
          phase: 'Phase 2',
          title: 'Opt-In Notification Preview Shield',
          permissionLevel: 'Explicit Notification Access',
          description:
            'Optional background shield using Android Notification Listener to inspect incoming message previews from unknown senders before you open a link.',
          safeguard: 'On-device pre-filter skips saved contacts and standard bank OTPs locally.',
        },
        {
          phase: 'Phase 3',
          title: 'Permission-Based Automatic SMS Analysis',
          permissionLevel: 'Opt-In RECEIVE_SMS on supported devices',
          description:
            'Full opt-in automatic SMS screening with a Prominent Disclosure consent screen, calm local risk alert banners, and one-tap pause/revoke controls.',
          safeguard: 'Only unknown SMS containing URLs or financial threat cues are checked.',
        },
      ],
    },
    emergencyModal: {
      title: 'Indian Cybercrime & Fraud Helplines',
      subtitle:
        'If you already clicked a suspicious link, shared an OTP, or lost money in a UPI/bank scam, act within the first hour for the best chance of freezing the transaction.',
      closeLabel: 'Close',
      helplineTitle: 'National Cyber Crime Helpline',
      helplineNumber: '1930',
      helplineDesc: '24x7 toll-free helpline across India to freeze fraudulent bank/UPI transfers immediately.',
      portalTitle: 'National Cyber Crime Reporting Portal',
      portalUrl: 'https://cybercrime.gov.in',
      portalDesc: 'File an official online complaint for financial fraud, phishing, or impersonation.',
      chakshuTitle: 'Sanchar Saathi — Chakshu Portal',
      chakshuDesc: 'Report suspected fraud SMS, WhatsApp messages, and scam phone calls to DoT at sancharsaathi.gov.in.',
      checklistHeading: 'Immediate steps if you already responded:',
      checklist: [
        'Call 1930 immediately and keep the transaction reference number (UTR) and screenshot ready.',
        'Call your bank’s official customer care number (from the back of your card) to block your card or netbanking.',
        'If you installed an APK or remote-access app (AnyDesk/QuickSupport), turn off mobile data/Wi-Fi and uninstall it right away.',
        'Change your banking and email passwords from a different, safe device.',
      ],
    },
    footer: {
      tagline: 'ScamLens AI — Multilingual digital scam awareness platform for Indian smartphone users.',
      disclaimer:
        'AI guidance helps spot common scam indicators but does not guarantee 100% accuracy. Always confirm financial or account alerts directly through official apps.',
      helplineShort: 'India Cyber Crime Helpline: 1930 · cybercrime.gov.in',
    },
    samples: [
      {
        id: 'bank-kyc',
        label: 'Bank KYC Block',
        category: 'Impersonation',
        text: 'Dear SBI User, your YONO account & PAN KYC has expired today. Your account will be suspended in 2 hours. Update immediately here: http://sbi-kyc-verify-now.xyz/login',
      },
      {
        id: 'electricity-bill',
        label: 'Electricity Cut',
        category: 'Urgency Threat',
        text: 'Dear Consumer, your electricity power will be disconnected tonight at 9:30 PM because your previous month bill was not updated. Immediately call our Electricity Officer at 9876543210.',
      },
      {
        id: 'upi-cashback',
        label: 'UPI Cashback Trap',
        category: 'UPI Fraud',
        text: 'Congratulations! You have received Rs. 4,999 cashback on PhonePe. Open your UPI app, accept the collect request, and enter your 6-digit UPI PIN to credit the amount to your bank account.',
      },
      {
        id: 'fake-prize',
        label: 'Hindi Lottery Scam',
        category: 'Fake Prize',
        text: 'बधाई हो! आपका मोबाइल नंबर KBC लकी ड्रॉ में ₹25,00,000 जीत चुका है। इनाम पाने के लिए अभी ₹2,500 रजिस्ट्रेशन फीस भेजें और लिंक पर क्लिक करें: http://bit.ly/kbc-prize-claim',
      },
      {
        id: 'ambiguous-offer',
        label: 'Card Upgrade Offer',
        category: 'Ambiguous',
        text: 'Hello, your pre-approved festive credit card upgrade with 2,500 bonus reward points is available till Sunday. Reply YES to receive a callback from our sales desk.',
      },
      {
        id: 'legit-otp',
        label: 'Genuine Bank OTP',
        category: 'Safe Example',
        text: '482910 is your OTP for login to HDFC Bank NetBanking. Valid for 5 minutes. Do NOT share this OTP with anyone including bank staff.',
      },
    ],
  },

  hi: {
    brandName: 'ScamLens AI',
    nav: {
      analyzer: 'मैसेज जांचें',
      scamGuide: 'आम स्कैम',
      privacy: 'गोपनीयता',
      androidPlan: 'Android योजना',
      helplineCta: 'हेल्पलाइन 1930',
    },
    hero: {
      kicker: 'भारतीय डिजिटल सुरक्षा जांच · English · हिन्दी · मराठी',
      title: 'लिंक पर क्लिक या भुगतान करने से पहले संदिग्ध मैसेज जांचें।',
      subtitle:
        'कोई भी SMS, WhatsApp फॉरवर्ड पेस्ट करें या स्क्रीनशॉट अपलोड करें। ScamLens AI बिना किसी लॉगिन और बिना डेटा सेव किए सरल भाषा में खतरा समझाता है।',
      privacyNote: 'कोई लॉगिन नहीं · आपका कोई भी मैसेज या स्क्रीनशॉट सेव नहीं होता',
    },
    input: {
      languageLabel: 'परिणाम की भाषा',
      modeText: 'मैसेज पेस्ट करें',
      modeScreenshot: 'स्क्रीनशॉट अपलोड करें',
      textLabel: 'संदिग्ध SMS या WhatsApp मैसेज',
      textPlaceholder:
        'उदाहरण: प्रिय ग्राहक, आपका बैंक KYC आज बंद हो जाएगा। तुरंत इस लिंक पर क्लिक करें...',
      charCountSuffix: 'अक्षर',
      maskToggleLabel: 'जांच से पहले फोन नंबर, 12-अंकीय ID और कार्ड नंबर छिपाएं',
      maskToggleHint: 'भेजने से पहले आपके डिवाइस पर ही नंबर छिपा दिए जाएंगे।',
      uploadTitle: 'मैसेज का स्क्रीनशॉट यहाँ डालें',
      uploadSubtitle: 'PNG, JPG या WebP (अधिकतम 5 MB)। SMS, WhatsApp या पेमेंट स्क्रीनशॉट चुनें।',
      uploadButton: 'स्क्रीनशॉट चुनें',
      removeImage: 'हटाएं',
      changeImage: 'बदलें',
      optionalCaptionLabel: 'अतिरिक्त जानकारी (वैकल्पिक — यह किसने भेजा)',
      optionalCaptionPlaceholder: 'उदाहरण: अनजान मोबाइल नंबर से बिजली ऑफिस के नाम पर आया',
      samplesHeading: 'इन भारतीय उदाहरणों को आज़माएं:',
      analyzeButton: 'मैसेज जांचें',
      analyzingButton: 'जांच हो रही है...',
      clearButton: 'साफ करें',
      validationEmptyText: 'कृपया कोई मैसेज पेस्ट करें या नीचे दिए गए उदाहरण चुनें।',
      validationNoImage: 'कृपया जांच के लिए PNG, JPG या WebP स्क्रीनशॉट चुनें।',
      validationInvalidFile: 'कृपया केवल PNG, JPG या WebP इमेज फाइल चुनें।',
      validationFileTooLarge: 'यह इमेज 5 MB से बड़ी है। कृपया छोटा स्क्रीनशॉट चुनें।',
    },
    verdict: {
      emptyTitle: 'संदिग्ध मैसेज की जांच के लिए तैयार',
      emptySubtitle:
        'बाईं ओर कोई भी SMS पेस्ट करें या स्क्रीनशॉट अपलोड करें। कुछ ही सेकंड में सरल भाषा में पूरी रिपोर्ट मिलेगी।',
      emptySteps: [
        'अंग्रेज़ी, हिन्दी, मराठी या हिंग्लिश में मैसेज पेस्ट करें या स्क्रीनशॉट डालें।',
        'स्पष्ट कारणों के साथ जानें कि खतरा कम, मध्यम या अधिक है।',
        'सुरक्षा के अगले कदम पढ़ें—पेज बंद करते ही सब कुछ मिट जाता है।',
      ],
      loadingTitle: 'मैसेज में धोखाधड़ी के संकेतों की जांच हो रही है',
      loadingSubtitle: 'संदिग्ध लिंक, जल्दबाज़ी की धमकी, नकली पहचान और UPI जाल की जांच...',
      errorTitle: 'जांच पूरी नहीं हो सकी',
      retryButton: 'फिर से कोशिश करें',
      riskLabels: {
        LOW: 'कम जोखिम (Low Risk)',
        MEDIUM: 'मध्यम जोखिम (Medium Risk)',
        HIGH: 'अधिक जोखिम (High Risk)',
      },
      riskDescriptions: {
        LOW: 'धोखाधड़ी के बड़े संकेत नहीं मिले, फिर भी अनजान अनुरोध की पुष्टि ज़रूर करें।',
        MEDIUM: 'कुछ अपुष्ट या सावधानी वाले संकेत हैं। कोई कदम उठाने से पहले आधिकारिक स्रोत से जांचें।',
        HIGH: 'यह ठगी (स्कैम) का मजबूत संकेत है। लिंक न खोलें, OTP या पैसे न भेजें।',
      },
      categoryLabel: 'पहचाना गया पैटर्न',
      extractedTextLabel: 'स्क्रीनशॉट से पढ़ा गया टेक्स्ट',
      redFlagsHeading: 'यह मैसेज संदिग्ध क्यों लग रहा है',
      cautionNotesHeading: 'सावधानी के लिए इन बातों की जांच करें',
      noRedFlagsNote: 'इस मैसेज में धोखाधड़ी के कोई गंभीर संकेत नहीं मिले।',
      recommendationsHeading: 'अब आपको क्या करना चाहिए',
      legitimateHeading: 'यह सुरक्षित क्यों लग रहा है',
      translateBannerText: 'आपने भाषा बदल दी है। क्या इस परिणाम को हिन्दी में देखना चाहते हैं?',
      translateButton: 'परिणाम हिन्दी में देखें',
      checkAnotherButton: 'दूसरा मैसेज जांचें',
      reportCybercrimeButton: 'रिपोर्ट / हेल्पलाइन 1930',
      privacyFooterNote: 'अस्थायी मेमोरी में जांच · किसी डेटाबेस में सेव नहीं किया जाता',
    },
    scamGuide: {
      heading: 'भारत में होने वाले आम डिजिटल स्कैम पहचानें',
      subheading:
        'ज़्यादातर ठगी डर, कम समय की धमकी या अचानक इनाम के लालच पर काम करती है। किसी भी कार्ड पर क्लिक करके उदाहरण जांचें।',
      watchOutLabel: 'सावधान रहें',
      safeHabitLabel: 'सुरक्षित आदत',
      trySampleLabel: 'उदाहरण जांचकर देखें',
      items: [
        {
          id: 'kyc',
          title: 'नकली बैंक KYC और खाता बंद होने की धमकी',
          exampleTag: 'नकली पहचान · फ़िशिंग',
          watchOutFor:
            'यह धमकी कि आज PAN/KYC अपडेट न करने पर आपका बैंक खाता या नेटबैंकिंग बंद हो जाएगी, और साथ में संदिग्ध छोटा लिंक।',
          safeHabit:
            'बैंक कभी भी SMS लिंक या WhatsApp से KYC नहीं मांगते। हमेशा सीधे आधिकारिक बैंक ऐप खोलें।',
          sampleId: 'bank-kyc',
        },
        {
          id: 'electricity',
          title: 'आज रात बिजली कनेक्शन कटने का डर',
          exampleTag: 'जल्दबाज़ी की धमकी · रिमोट ऐप',
          watchOutFor:
            'मैसेज में लिखा होना कि पिछला बिल अपडेट नहीं हुआ इसलिए रात 9:30 बजे बिजली कट जाएगी, और 10-अंकीय निजी नंबर पर कॉल करने को कहना।',
          safeHabit:
            'कभी भी WhatsApp पर भेजी गई APK फाइल या AnyDesk/TeamViewer ऐप इंस्टॉल न करें।',
          sampleId: 'electricity-bill',
        },
        {
          id: 'upi',
          title: 'UPI कैशबैक और कलेक्ट रिक्वेस्ट जाल',
          exampleTag: 'वित्तीय ठगी · UPI PIN',
          watchOutFor:
            'अनजान व्यक्ति द्वारा रिफंड या कैशबैक देने के नाम पर QR कोड स्कैन करने या UPI PIN डालने को कहना।',
          safeHabit:
            'पैसे प्राप्त करने के लिए कभी भी UPI PIN नहीं डालना पड़ता। PIN डालने से पैसे हमेशा आपके खाते से कटते हैं।',
          sampleId: 'upi-cashback',
        },
        {
          id: 'prize',
          title: 'नकली लॉटरी, KBC और सरकारी योजना इनाम',
          exampleTag: 'नकली इनाम · अग्रिम शुल्क',
          watchOutFor:
            '₹25 लाख लॉटरी या बोनस जीतने का दावा और इनाम पाने के लिए रजिस्ट्रेशन या GST फीस मांगना।',
          safeHabit:
            'कोई भी असली इनाम या सरकारी योजना पहले प्रोसेसिंग फीस या निजी UPI पर पैसे नहीं मांगती।',
          sampleId: 'fake-prize',
        },
      ],
    },
    privacySection: {
      heading: 'शुरुआत से गोपनीयता को प्राथमिकता',
      subheading:
        'संदिग्ध मैसेज में कई बार फोन नंबर या निजी जानकारी हो सकती है। ScamLens AI बिना किसी रिकॉर्ड के सुरक्षित जांच देता है।',
      pillars: [
        {
          title: 'कोई लॉगिन नहीं, कोई हिस्ट्री नहीं',
          detail:
            'इसमें कोई यूज़र अकाउंट, स्कैन हिस्ट्री डेटाबेस या आपके मैसेज/स्क्रीनशॉट को सहेजने वाला सर्वर लॉग नहीं है।',
        },
        {
          title: 'केवल अस्थायी मेमोरी में जांच',
          detail:
            'आपका मैसेज सुरक्षित सर्वर के ज़रिए Google Gemini तक जाता है और परिणाम मिलते ही मेमोरी से हटा दिया जाता है।',
        },
        {
          title: 'डिवाइस पर नंबर छिपाने की सुविधा',
          detail:
            'जांच से पहले आप अपने ब्राउज़र में ही 10-अंकीय मोबाइल नंबर और 12-अंकीय ID को छिपा सकते हैं।',
        },
      ],
    },
    androidSection: {
      heading: 'Android रोडमैप: अनुमति-आधारित ऑटोमैटिक SMS सुरक्षा',
      subheading:
        'हैकाथॉन के लिए पहले एक तेज़ वेब ऐप बनाया गया है, जिसके बाद चरणबद्ध तरीके से गोपनीयता-अनुकूल Android ऐप विकसित होगा।',
      policyNote:
        'Google Play की Restricted SMS नीति और भारत के DPDP Act 2023 सहमति सिद्धांतों के अनुरूप।',
      steps: [
        {
          phase: 'चरण 1',
          title: 'शेयर मेनू से तुरंत जांच',
          permissionLevel: 'कोई SMS अनुमति आवश्यक नहीं',
          description:
            'Android के Share मेनू में ScamLens AI जुड़ेगा—किसी भी WhatsApp या SMS स्क्रीनशॉट को एक टैप में जांचें।',
          safeguard: 'केवल वही मैसेज जांचा जाएगा जिसे आप स्वयं शेयर करेंगे।',
        },
        {
          phase: 'चरण 2',
          title: 'वैकल्पिक नोटिफिकेशन प्रीव्यू सुरक्षा',
          permissionLevel: 'उपयोगकर्ता की स्पष्ट अनुमति से',
          description:
            'अनजान नंबर से आने वाले नोटिफिकेशन प्रीव्यू की जांच करके लिंक खोलने से पहले शांत चेतावनी दिखाना।',
          safeguard: 'सेव किए गए कॉन्टैक्ट्स और सामान्य बैंक OTP को फोन पर ही अनदेखा किया जाएगा।',
        },
        {
          phase: 'चरण 3',
          title: 'अनुमति-आधारित ऑटोमैटिक SMS जांच',
          permissionLevel: 'समर्थित डिवाइस पर Opt-In RECEIVE_SMS',
          description:
            'स्पष्ट सहमति स्क्रीन, स्थानीय अलर्ट बैनर और एक-टैप बंद करने के विकल्प के साथ स्वचालित SMS सुरक्षा।',
          safeguard: 'केवल अनजान नंबरों के लिंक या वित्तीय धमकी वाले SMS ही जांचे जाएंगे।',
        },
      ],
    },
    emergencyModal: {
      title: 'भारतीय साइबर क्राइम हेल्पलाइन',
      subtitle:
        'यदि आपने गलती से लिंक पर क्लिक कर दिया है, OTP साझा किया है या पैसे कट गए हैं, तो पहले एक घंटे के भीतर रिपोर्ट करने से राशि फ्रीज़ होने की संभावना सबसे अधिक होती है।',
      closeLabel: 'बंद करें',
      helplineTitle: 'राष्ट्रीय साइबर क्राइम हेल्पलाइन',
      helplineNumber: '1930',
      helplineDesc: 'धोखाधड़ी वाले बैंक/UPI लेनदेन को तुरंत रोकने के लिए भारत भर में 24x7 टोल-फ्री नंबर।',
      portalTitle: 'राष्ट्रीय साइबर क्राइम रिपोर्टिंग पोर्टल',
      portalUrl: 'https://cybercrime.gov.in',
      portalDesc: 'वित्तीय धोखाधड़ी, फ़िशिंग या नकली पहचान की आधिकारिक ऑनलाइन शिकायत दर्ज करें।',
      chakshuTitle: 'संचार साथी — चक्षु (Chakshu) पोर्टल',
      chakshuDesc: 'संदिग्ध फ्रॉड SMS, WhatsApp मैसेज और कॉल की रिपोर्ट sancharsaathi.gov.in पर करें।',
      checklistHeading: 'यदि आप पहले ही जवाब दे चुके हैं तो तुरंत यह करें:',
      checklist: [
        'तुरंत 1930 पर कॉल करें और लेनदेन नंबर (UTR) व स्क्रीनशॉट तैयार रखें।',
        'कार्ड के पीछे लिखे आधिकारिक बैंक नंबर पर कॉल करके कार्ड या नेटबैंकिंग ब्लॉक करवाएं।',
        'यदि कोई APK या AnyDesk जैसा ऐप इंस्टॉल किया है, तो तुरंत इंटरनेट बंद करके उसे अनइंस्टॉल करें।',
        'किसी दूसरे सुरक्षित फोन से अपने बैंक और ईमेल के पासवर्ड बदलें।',
      ],
    },
    footer: {
      tagline: 'ScamLens AI — भारतीय स्मार्टफोन उपयोगकर्ताओं के लिए बहुभाषी डिजिटल स्कैम जागरूकता मंच।',
      disclaimer:
        'AI विश्लेषण संदिग्ध पैटर्न पहचानने में मदद करता है, लेकिन 100% सटीकता की गारंटी नहीं देता। वित्तीय संदेश हमेशा आधिकारिक ऐप में जांचें।',
      helplineShort: 'भारत साइबर क्राइम हेल्पलाइन: 1930 · cybercrime.gov.in',
    },
    samples: [
      {
        id: 'bank-kyc',
        label: 'बैंक KYC धमकी',
        category: 'नकली पहचान',
        text: 'Dear SBI User, your YONO account & PAN KYC has expired today. Your account will be suspended in 2 hours. Update immediately here: http://sbi-kyc-verify-now.xyz/login',
      },
      {
        id: 'electricity-bill',
        label: 'बिजली बिल कटौती',
        category: 'जल्दबाज़ी की धमकी',
        text: 'प्रिय उपभोक्ता, पिछले महीने का बिल अपडेट न होने के कारण आज रात 9:30 बजे आपकी बिजली काट दी जाएगी। तुरंत हमारे अधिकारी को 9876543210 पर कॉल करें।',
      },
      {
        id: 'upi-cashback',
        label: 'UPI कैशबैक जाल',
        category: 'UPI ठगी',
        text: 'बधाई हो! आपको PhonePe पर ₹4,999 का कैशबैक मिला है। पैसे बैंक खाते में पाने के लिए कलेक्ट रिक्वेस्ट स्वीकार करें और अपना 6-अंकीय UPI PIN डालें।',
      },
      {
        id: 'fake-prize',
        label: 'KBC लॉटरी स्कैम',
        category: 'नकली इनाम',
        text: 'बधाई हो! आपका मोबाइल नंबर KBC लकी ड्रॉ में ₹25,00,000 जीत चुका है। इनाम पाने के लिए अभी ₹2,500 रजिस्ट्रेशन फीस भेजें: http://bit.ly/kbc-prize-claim',
      },
      {
        id: 'ambiguous-offer',
        label: 'कार्ड अपग्रेड ऑफर',
        category: 'अस्पष्ट उदाहरण',
        text: 'नमस्ते, रविवार तक 2,500 बोनस रिवॉर्ड पॉइंट्स के साथ आपका प्री-अप्रूव्ड क्रेडिट कार्ड अपग्रेड उपलब्ध है। हमारे सेल्स डेस्क से कॉलबैक पाने के लिए YES लिखकर भेजें।',
      },
      {
        id: 'legit-otp',
        label: 'असली बैंक OTP',
        category: 'सुरक्षित उदाहरण',
        text: '482910 is your OTP for login to HDFC Bank NetBanking. Valid for 5 minutes. Do NOT share this OTP with anyone including bank staff.',
      },
    ],
  },

  mr: {
    brandName: 'ScamLens AI',
    nav: {
      analyzer: 'मेसेज तपासा',
      scamGuide: 'सामान्य फसवणूक',
      privacy: 'गोपनीयता',
      androidPlan: 'Android योजना',
      helplineCta: 'हेल्पलाइन 1930',
    },
    hero: {
      kicker: 'भारतीय डिजिटल सुरक्षा तपासणी · English · हिन्दी · मराठी',
      title: 'लिंकवर क्लिक किंवा पेमेंट करण्यापूर्वी संशयास्पद मेसेज तपासा.',
      subtitle:
        'कोणताही SMS, WhatsApp मेसेज पेस्ट करा किंवा स्क्रीनशॉट अपलोड करा. ScamLens AI कोणतेही लॉगिन न घेता आणि माहिती सेव्ह न करता सोप्या भाषेत धोका समजावते.',
      privacyNote: 'लॉगिनची गरज नाही · तुमचा मेसेज किंवा स्क्रीनशॉट कुठेही सेव्ह होत नाही',
    },
    input: {
      languageLabel: 'निकालाची भाषा',
      modeText: 'मेसेज पेस्ट करा',
      modeScreenshot: 'स्क्रीनशॉट अपलोड करा',
      textLabel: 'संशयास्पद SMS किंवा WhatsApp मेसेज',
      textPlaceholder:
        'उदाहरण: प्रिय ग्राहक, तुमचे बँक खाते आज बंद होणार आहे. तात्काळ KYC अपडेट करण्यासाठी या लिंकवर क्लिक करा...',
      charCountSuffix: 'अक्षरे',
      maskToggleLabel: 'तपासणीपूर्वी फोन नंबर, 12-अंकी ID आणि कार्ड नंबर लपवा',
      maskToggleHint: 'पाठवण्यापूर्वी तुमच्याच डिव्हाइसवर नंबर लपवले जातील.',
      uploadTitle: 'मेसेजचा स्क्रीनशॉट येथे टाका',
      uploadSubtitle: 'PNG, JPG किंवा WebP (कमाल 5 MB). SMS, WhatsApp किंवा पेमेंट स्क्रीनशॉट निवडा.',
      uploadButton: 'स्क्रीनशॉट निवडा',
      removeImage: 'काढा',
      changeImage: 'बदला',
      optionalCaptionLabel: 'अतिरिक्त माहिती (पर्यायी — हा मेसेज कोणी पाठवला)',
      optionalCaptionPlaceholder: 'उदाहरण: अनोळखी नंबरवरून वीज कार्यालयाच्या नावाने आला',
      samplesHeading: 'ही भारतीय उदाहरणे तपासून पहा:',
      analyzeButton: 'मेसेज तपासा',
      analyzingButton: 'तपासणी सुरू आहे...',
      clearButton: 'साफ करा',
      validationEmptyText: 'कृपया मेसेज पेस्ट करा किंवा खालील उदाहरण निवडा.',
      validationNoImage: 'कृपया तपासणीसाठी PNG, JPG किंवा WebP स्क्रीनशॉट निवडा.',
      validationInvalidFile: 'कृपया वैध PNG, JPG किंवा WebP इमेज फाइल निवडा.',
      validationFileTooLarge: 'ही इमेज 5 MB पेक्षा मोठी आहे. कृपया लहान स्क्रीनशॉट निवडा.',
    },
    verdict: {
      emptyTitle: 'संशयास्पद मेसेज तपासण्यासाठी तयार',
      emptySubtitle:
        'डावीकडे कोणताही SMS पेस्ट करा किंवा स्क्रीनशॉट अपलोड करा. काही सेकंदात सोप्या मराठीत स्पष्ट अहवाल मिळेल.',
      emptySteps: [
        'इंग्रजी, हिंदी, मराठी किंवा हिंग्लिशमधील मेसेज पेस्ट करा किंवा स्क्रीनशॉट द्या.',
        'स्पष्ट कारणांसह धोका कमी, मध्यम की जास्त आहे ते पहा.',
        'सुरक्षेचे उपाय वाचा—तपासणी झाल्यावर कोणताही डेटा सेव्ह राहत नाही.',
      ],
      loadingTitle: 'मेसेजमधील फसवणुकीचे संकेत तपासले जात आहेत',
      loadingSubtitle: 'संशयास्पद लिंक, घाईची धमकी, बनावट ओळख आणि UPI सापळ्यांची तपासणी...',
      errorTitle: 'तपासणी पूर्ण होऊ शकली नाही',
      retryButton: 'पुन्हा प्रयत्न करा',
      riskLabels: {
        LOW: 'कमी धोका (Low Risk)',
        MEDIUM: 'मध्यम धोका (Medium Risk)',
        HIGH: 'जास्त धोका (High Risk)',
      },
      riskDescriptions: {
        LOW: 'फसवणुकीचे मोठे संकेत आढळले नाहीत, तरीही अनोळखी विनंतीची खात्री करा.',
        MEDIUM: 'काही संशयास्पद किंवा खात्री नसलेले संकेत आहेत. कारवाईपूर्वी अधिकृत अॅपवर तपासा.',
        HIGH: 'ही फसवणूक (स्कॅम) असण्याची दाट शक्यता आहे. लिंक उघडू नका, OTP किंवा पैसे देऊ नका.',
      },
      categoryLabel: 'आढळलेला प्रकार',
      extractedTextLabel: 'स्क्रीनशॉटमधून वाचलेला मजकूर',
      redFlagsHeading: 'हा मेसेज संशयास्पद का वाटतो',
      cautionNotesHeading: 'काळजीसाठी या गोष्टी तपासा',
      noRedFlagsNote: 'या मेसेजमध्ये फसवणुकीचे गंभीर संकेत आढळले नाहीत.',
      recommendationsHeading: 'आता पुढे काय करावे',
      legitimateHeading: 'हा सुरक्षित का वाटतो',
      translateBannerText: 'तुम्ही भाषा बदलली आहे. हा निकाल मराठीत पहायचा आहे का?',
      translateButton: 'निकाल मराठीत पहा',
      checkAnotherButton: 'दुसरा मेसेज तपासा',
      reportCybercrimeButton: 'तक्रार / हेल्पलाइन 1930',
      privacyFooterNote: 'तात्पुरत्या मेमरीत तपासणी · कोणत्याही डेटाबेसमध्ये सेव्ह होत नाही',
    },
    scamGuide: {
      heading: 'भारतातील सामान्य डिजिटल फसवणुकीचे प्रकार ओळखा',
      subheading:
        'बहुतेक फसवणुकीत भीती, तातडीची मुदत किंवा अचानक बक्षिसाचे आमिष वापरले जाते. उदाहरण तपासण्यासाठी कोणत्याही कार्डवर क्लिक करा.',
      watchOutLabel: 'लक्षात ठेवा',
      safeHabitLabel: 'सुरक्षित सवय',
      trySampleLabel: 'उदाहरण तपासून पहा',
      items: [
        {
          id: 'kyc',
          title: 'बनावट बँक KYC आणि खाते बंद होण्याची धमकी',
          exampleTag: 'बनावट ओळख · फिशिंग',
          watchOutFor:
            'आज PAN/KYC अपडेट न केल्यास बँक खाते बंद होईल अशी धमकी आणि त्यासोबत संशयास्पद लहान लिंक.',
          safeHabit:
            'बँका कधीही SMS लिंक किंवा WhatsApp द्वारे KYC मागत नाहीत. थेट अधिकृत बँक अॅप उघडून तपासा.',
          sampleId: 'bank-kyc',
        },
        {
          id: 'electricity',
          title: 'आज रात्री वीज पुरवठा खंडित होण्याची धमकी',
          exampleTag: 'घाईची धमकी · रिमोट अॅप',
          watchOutFor:
            'मागील महिन्याचे बिल अपडेट न झाल्याने रात्री 9:30 वाजता वीज तोडली जाईल असा मेसेज आणि खाजगी 10-अंकी नंबरवर कॉल करण्यास सांगणे.',
          safeHabit:
            'WhatsApp वर आलेली APK फाइल किंवा AnyDesk/TeamViewer सारखे अॅप कधीही इंस्टॉल करू नका.',
          sampleId: 'electricity-bill',
        },
        {
          id: 'upi',
          title: 'UPI कॅशबॅक आणि कलेक्ट रिक्वेस्ट सापळा',
          exampleTag: 'आर्थिक फसवणूक · UPI PIN',
          watchOutFor:
            'अनोळखी व्यक्तीने रिफंड किंवा कॅशबॅक मिळवण्यासाठी QR कोड स्कॅन करण्यास किंवा UPI PIN टाकण्यास सांगणे.',
          safeHabit:
            'पैसे मिळवण्यासाठी कधीही UPI PIN टाकावा लागत नाही. PIN टाकल्यास पैसे नेहमी तुमच्या खात्यातून वजा होतात.',
          sampleId: 'upi-cashback',
        },
        {
          id: 'prize',
          title: 'बनावट लॉटरी, KBC आणि सरकारी योजना बक्षीस',
          exampleTag: 'खोटे बक्षीस · आगाऊ फी',
          watchOutFor:
            '₹25 लाखांची लॉटरी किंवा सरकारी बोनस लागल्याचा दावा आणि त्यासाठी रजिस्ट्रेशन किंवा GST फी मागणे.',
          safeHabit:
            'कोणतेही खरे बक्षीस किंवा सरकारी योजना आधी प्रोसेसिंग फी किंवा खाजगी UPI वर पैसे मागत नाही.',
          sampleId: 'fake-prize',
        },
      ],
    },
    privacySection: {
      heading: 'पहिल्या दिवसापासून गोपनीयतेला प्राधान्य',
      subheading:
        'संशयास्पद मेसेजमध्ये फोन नंबर किंवा वैयक्तिक माहिती असू शकते. ScamLens AI कोणताही रेकॉर्ड न ठेवता सुरक्षित तपासणी करते.',
      pillars: [
        {
          title: 'लॉगिन नाही, हिस्ट्री सेव्ह नाही',
          detail:
            'कोणतेही युझर अकाउंट नाही, स्कॅन हिस्ट्री डेटाबेस नाही आणि तुमचे मेसेज किंवा स्क्रीनशॉट कुठेही साठवले जात नाहीत.',
        },
        {
          title: 'फक्त तात्पुरत्या मेमरीत तपासणी',
          detail:
            'तुमचा मेसेज सुरक्षित सर्व्हरद्वारे Google Gemini कडे जातो आणि निकाल मिळताच मेमरीमधून नष्ट केला जातो.',
        },
        {
          title: 'डिव्हाइसवरच नंबर लपवण्याची सोय',
          detail:
            'तपासणीपूर्वी तुम्ही ब्राउझरमध्येच 10-अंकी मोबाईल नंबर आणि 12-अंकी ID लपवू शकता.',
        },
      ],
    },
    androidSection: {
      heading: 'Android रोडमॅप: परवानगी-आधारित स्वयंचलित SMS सुरक्षा',
      subheading:
        'हॅकॅथॉनसाठी प्रथम वेगवान वेब अॅप तयार केले आहे, त्यानंतर टप्प्याटप्प्याने गोपनीयता-सुरक्षित Android अॅप विकसित केले जाईल.',
      policyNote:
        'Google Play च्या Restricted SMS धोरणाशी आणि भारताच्या DPDP Act 2023 संमती नियमांशी सुसंगत.',
      steps: [
        {
          phase: 'टप्पा 1',
          title: 'शेअर मेनूमधून थेट तपासणी',
          permissionLevel: 'कोणत्याही SMS परवानगीची गरज नाही',
          description:
            'Android च्या Share मेनूमध्ये ScamLens AI दिसेल—कोणताही WhatsApp किंवा SMS स्क्रीनशॉट एका टॅपमध्ये तपासा.',
          safeguard: 'फक्त तुम्ही निवडलेला मेसेजच तपासला जातो.',
        },
        {
          phase: 'टप्पा 2',
          title: 'पर्यायी नोटिफिकेशन प्रिव्ह्यू संरक्षण',
          permissionLevel: 'युझरच्या स्पष्ट संमतीने',
          description:
            'अनोळखी नंबरवरून येणाऱ्या नोटिफिकेशन प्रिव्ह्यूची तपासणी करून लिंक उघडण्यापूर्वी शांत सूचना देणे.',
          safeguard: 'सेव्ह केलेले कॉन्टॅक्ट्स आणि नेहमीचे बँक OTP फोनवरच वगळले जातात.',
        },
        {
          phase: 'टप्पा 3',
          title: 'परवानगी-आधारित स्वयंचलित SMS तपासणी',
          permissionLevel: 'सपोर्टेड डिव्हाइसवर Opt-In RECEIVE_SMS',
          description:
            'स्पष्ट संमती स्क्रीन, लोकल अलर्ट बॅनर आणि एका टॅपमध्ये बंद करण्याच्या सुविधेसह स्वयंचलित SMS सुरक्षा.',
          safeguard: 'केवळ अनोळखी नंबरवरील लिंक किंवा आर्थिक धमकीचे SMS तपासले जातील.',
        },
      ],
    },
    emergencyModal: {
      title: 'भारतीय सायबर क्राईम हेल्पलाइन',
      subtitle:
        'तुम्ही चुकून संशयास्पद लिंकवर क्लिक केले असल्यास, OTP दिला असल्यास किंवा पैसे कट झाले असल्यास पहिल्या एका तासात तक्रार केल्यास रक्कम गोठवण्याची शक्यता सर्वाधिक असते.',
      closeLabel: 'बंद करा',
      helplineTitle: 'राष्ट्रीय सायबर क्राईम हेल्पलाइन',
      helplineNumber: '1930',
      helplineDesc: 'फसवणुकीचे बँक/UPI व्यवहार तात्काळ थांबवण्यासाठी भारतभर 24x7 टोल-फ्री क्रमांक.',
      portalTitle: 'राष्ट्रीय सायबर क्राईम रिपोर्टिंग पोर्टल',
      portalUrl: 'https://cybercrime.gov.in',
      portalDesc: 'आर्थिक फसवणूक, फिशिंग किंवा बनावट ओळखीची अधिकृत ऑनलाइन तक्रार नोंदवा.',
      chakshuTitle: 'संचार साथी — चक्षु (Chakshu) पोर्टल',
      chakshuDesc: 'संशयास्पद फ्रॉड SMS, WhatsApp मेसेज आणि कॉल्सची तक्रार sancharsaathi.gov.in वर करा.',
      checklistHeading: 'तुम्ही आधीच प्रतिसाद दिला असल्यास तात्काळ हे करा:',
      checklist: [
        'तात्काळ 1930 वर कॉल करा आणि व्यवहार क्रमांक (UTR) व स्क्रीनशॉट तयार ठेवा.',
        'कार्डच्या मागे दिलेल्या अधिकृत बँक नंबरवर कॉल करून कार्ड किंवा नेटबँकिंग ब्लॉक करा.',
        'कोणतीही APK फाइल किंवा AnyDesk सारखे अॅप इंस्टॉल केले असल्यास लगेच इंटरनेट बंद करून ते अनइंस्टॉल करा.',
        'दुसऱ्या सुरक्षित डिव्हाइसवरून बँक आणि ईमेलचे पासवर्ड बदला.',
      ],
    },
    footer: {
      tagline: 'ScamLens AI — भारतीय स्मार्टफोन वापरकर्त्यांसाठी बहुभाषिक डिजिटल फसवणूक जागरूकता व्यासपीठ.',
      disclaimer:
        'AI तपासणी संशयास्पद संकेत ओळखण्यास मदत करते, परंतु 100% अचूकतेची हमी देत नाही. आर्थिक संदेश नेहमी अधिकृत अॅपमध्ये तपासा.',
      helplineShort: 'भारत सायबर क्राईम हेल्पलाइन: 1930 · cybercrime.gov.in',
    },
    samples: [
      {
        id: 'bank-kyc',
        label: 'बँक KYC धमकी',
        category: 'बनावट ओळख',
        text: 'Dear SBI User, your YONO account & PAN KYC has expired today. Your account will be suspended in 2 hours. Update immediately here: http://sbi-kyc-verify-now.xyz/login',
      },
      {
        id: 'electricity-bill',
        label: 'वीज बिल कटौती',
        category: 'घाईची धमकी',
        text: 'प्रिय ग्राहक, तुमचे मागील महिन्याचे वीज बिल अपडेट न झाल्यामुळे आज रात्री 9:30 वाजता वीज कनेक्शन तोडले जाईल. तात्काळ आमच्या अधिकाऱ्याला 9876543210 वर कॉल करा.',
      },
      {
        id: 'upi-cashback',
        label: 'UPI कॅशबॅक सापळा',
        category: 'UPI फसवणूक',
        text: 'अभिनंदन! तुम्हाला PhonePe वर ₹4,999 कॅशबॅक मिळाला आहे. रक्कम बँक खात्यात मिळवण्यासाठी कलेक्ट रिक्वेस्ट स्वीकारा आणि तुमचा 6-अंकी UPI PIN टाका.',
      },
      {
        id: 'fake-prize',
        label: 'खोटी लॉटरी बक्षीस',
        category: 'खोटे बक्षीस',
        text: 'अभिनंदन! तुमच्या मोबाईल नंबरला KBC लकी ड्रॉमध्ये ₹25,00,000 चे बक्षीस लागले आहे. बक्षीस मिळवण्यासाठी लगेच ₹2,500 रजिस्ट्रेशन फी पाठवा: http://bit.ly/kbc-prize-claim',
      },
      {
        id: 'ambiguous-offer',
        label: 'कार्ड अपग्रेड ऑफर',
        category: 'संदिग्ध उदाहरण',
        text: 'नमस्कार, रविवारपर्यंत 2,500 बोनस रिवॉर्ड पॉइंट्ससह तुमचे प्री-अप्रूव्ड क्रेडिट कार्ड अपग्रेड उपलब्ध आहे. आमच्या सेल्स डेस्ककडून कॉलबॅक मिळवण्यासाठी YES रिप्लाय करा.',
      },
      {
        id: 'legit-otp',
        label: 'खरा बँक OTP',
        category: 'सुरक्षित उदाहरण',
        text: '482910 is your OTP for login to HDFC Bank NetBanking. Valid for 5 minutes. Do NOT share this OTP with anyone including bank staff.',
      },
    ],
  },
};
