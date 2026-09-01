/* ==========================================================================
   EDUCHRONIX LMS &mdash; DATA MODULE (js/data.js)
   Contains course structures, subjects, chapters, and video metadata
   ========================================================================== */

const commonSlideUrl = "https://drive.google.com/drive/folders/1-5oA9UX-6kipRQGjcl53rb0LU-Btv1Ig";

// Subject CDN Icons dictionary
const subjectIcons = {
  bgs: "fa-solid fa-earth-asia text-[#F9D2BA]",
  phy: "fa-solid fa-atom text-[#F7EAE0]",
  chem: "fa-solid fa-flask text-[#F9D2BA]",
  bio: "fa-solid fa-dna text-[#F7EAE0]",
  gmath: "fa-solid fa-calculator text-[#F9D2BA]",
  hmath: "fa-solid fa-square-root-variable text-[#F7EAE0]"
};

// MTM Subjects definition
const mtmSubjects = [
  {
    id: "bgs",
    title: "BGS",
    badge: "SSC 27",
    subtitle: "Complete BGS Course",
    posterText: "বাংলাদেশ ও বিশ্বপরিচয় FULL SYLLABUS",
    chapters: [
      {
        id: "bgs_ch1",
        title: "অধ্যায় ১: পূর্ব বাংলার আন্দোলন ও পূর্ব পাকিস্তানের উত্থান (১৯৪৭-১৯৭১)",
        posterText: "পূর্ব বাংলার আন্দোলন LIVE CLASS",
        lectures: [
          { id: "bgs_l1_1", title: "Class 01 || পূর্ব বাংলার আন্দোলন", duration: "Recorded", type: "youtube", src: "https://youtu.be/AWp6ycEvoZ4", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l1_2", title: "Class 02 || পূর্ব বাংলার আন্দোলন", duration: "Recorded", type: "youtube", src: "https://youtu.be/XV0eNKEKBZc?si=kXg3UzySiP2LuEX5", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l1_3", title: "Class 03 || পূর্ব বাংলার আন্দোলন", duration: "Recorded", type: "youtube", src: "https://youtu.be/Tl6T6D-Iewc?si=mjAFQ7k9NirkoPPJ", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l1_4", title: "Class 04 || পূর্ব বাংলার আন্দোলন", duration: "Recorded", type: "youtube", src: "https://youtu.be/ltjwOrvCzwk?si=MURE81m2b3hcJQ74", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch2",
        title: "অধ্যায় ২: স্বাধীন বাংলাদেশ",
        posterText: "স্বাধীন বাংলাদেশ LIVE CLASS",
        lectures: [
          { id: "bgs_l2_1", title: "Class 01 || স্বাধীন বাংলাদেশ", duration: "Recorded", type: "youtube", src: "https://youtu.be/JWDySVDfRxw?si=M9B1xTWNUpfrtzMa", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l2_2", title: "Class 02 || স্বাধীন বাংলাদেশ", duration: "Recorded", type: "youtube", src: "https://youtu.be/OOu47OljflY?si=NnekD_spx-mGh9qo", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l2_3", title: "Class 03 || স্বাধীন বাংলাদেশ", duration: "Recorded", type: "youtube", src: "https://youtu.be/Tl6T6D-Iewc?si=mjAFQ7k9NirkoPPJ", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l2_4", title: "Class 04 || স্বাধীন বাংলাদেশ", duration: "Recorded", type: "youtube", src: "https://youtu.be/_WkFeIiFQMo?si=EY6NWX-2heEvFItH", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch3",
        title: "অধ্যায় ৩: সৌরজগৎ ও ভূমণ্ডল",
        posterText: "সৌরজগৎ ও ভূমণ্ডল LIVE CLASS",
        lectures: [
          { id: "bgs_l3_1", title: "Class 01 || সৌরজগৎ ও ভূমণ্ডল", duration: "Recorded", type: "youtube", src: "https://youtu.be/kjs1l47eWxY?si=fO1eFm6IX7V0cThs", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l3_2", title: "Class 02 || সৌরজগৎ ও ভূমণ্ডল", duration: "Recorded", type: "youtube", src: "https://youtu.be/sfl1XaGpUJc?si=7Uy69Dsy7MMG_AIo", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch4",
        title: "অধ্যায় ৪: বাংলাদেশের ভূপ্রকৃতি ও জলবায়ু",
        posterText: "বাংলাদেশের ভূপ্রকৃতি ও জলবায়ু LIVE CLASS",
        lectures: [
          { id: "bgs_l4_1", title: "Class 01 || ভূপ্রকৃতি ও জলবায়ু", duration: "Recorded", type: "youtube", src: "https://youtu.be/snFZaKa5K_g?si=1VvdVBYbZ96F635f", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l4_2", title: "Class 02 || ভূপ্রকৃতি ও জলবায়ু", duration: "Recorded", type: "youtube", src: "https://youtu.be/xfqpSzT3Fd4?si=nyN0HIUFQN8FNeDK", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l4_3", title: "Class 03 || ভূপ্রকৃতি ও জলবায়ু", duration: "Recorded", type: "youtube", src: "https://youtu.be/kjs1l47eWxY?si=fO1eFm6IX7V0cThs", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l4_4", title: "Class 04 || ভূপ্রকৃতি ও জলবায়ু", duration: "Recorded", type: "youtube", src: "https://youtu.be/hh4PDIITjuc?si=Fq_amkD6aRigYTEn", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch5",
        title: "অধ্যায় ৫: বাংলাদেশের নদ-নদী ও প্রাকৃতিক সম্পদ",
        posterText: "নদ-নদী ও প্রাকৃতিক সম্পদ LIVE CLASS",
        lectures: [
          { id: "bgs_l5_1", title: "Class 01 || নদ-নদী ও সম্পদ", duration: "Recorded", type: "youtube", src: "https://youtu.be/36-tsJkkug8?si=2jA0ebEKdbMguKTG", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l5_2", title: "Class 02 || নদ-নদী ও সম্পদ", duration: "Recorded", type: "youtube", src: "https://youtu.be/VGMavN8gcNI?si=WH_-pvFkZ3NM70Yl", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch6",
        title: "অধ্যায় ৬: রাষ্ট্র, নাগরিকতা ও আইন",
        posterText: "রাষ্ট্র, নাগরিকতা ও আইন LIVE CLASS",
        lectures: [
          { id: "bgs_l6_1", title: "Class 01 || রাষ্ট্র, নাগরিকতা ও আইন", duration: "Recorded", type: "youtube", src: "https://youtu.be/J9-hKkiUMmY?si=ctIeDAJHBPqjFGtf", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l6_2", title: "Class 02 || রাষ্ট্র, নাগরিকতা ও আইন", duration: "Recorded", type: "youtube", src: "https://youtu.be/uHgHdv9MU9M?si=HzOkPk6GXDZsVKr2", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch7",
        title: "অধ্যায় ৭: বাংলাদেশের সরকার ব্যবস্থা",
        posterText: "বাংলাদেশের সরকার ব্যবস্থা LIVE CLASS",
        lectures: [
          { id: "bgs_l7_1", title: "Class 01 || সরকার ব্যবস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/v9lnq9WM-wM?si=BKYy2BLHXXzcsopL", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l7_2", title: "Class 02 || সরকার ব্যবস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/qqQBR4fuY3Q?si=3mLGJqGPDYbBvE2r", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch8",
        title: "অধ্যায় ৮: বাংলাদেশের গণতন্ত্র ও নির্বাচন",
        posterText: "গণতন্ত্র ও নির্বাচন LIVE CLASS",
        lectures: [
          { id: "bgs_l8_1", title: "Class 01 || গণতন্ত্র ও নির্বাচন", duration: "Recorded", type: "youtube", src: "https://youtu.be/gUuTVRGljvs?si=N3nvybfs-SvK6ZIY", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l8_2", title: "Class 02 || গণতন্ত্র ও নির্বাচন", duration: "Recorded", type: "youtube", src: "https://youtu.be/bqN_C38VtH4?si=9pndrc4iNYPN2BtA", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch9",
        title: "অধ্যায় ৯: আন্তর্জাতিক সংস্থা ও বাংলাদেশ",
        posterText: "আন্তর্জাতিক সংস্থা LIVE CLASS",
        lectures: [
          { id: "bgs_l9_1", title: "Class 01 || আন্তর্জাতিক সংস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/cxdQw_WeCro?si=lh8tU-xyDryk53jV", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l9_2", title: "Class 02 || আন্তর্জাতিক সংস্থা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/5FvP6CWNALg?si=z9i7zqmqjgb1S_vx", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch10",
        title: "অধ্যায় ১০: টেকসই উন্নয়ন অভীষ্ট (SDG)",
        posterText: "টেকসই উন্নয়ন অভীষ্ট LIVE CLASS",
        lectures: [
          { id: "bgs_l10_1", title: "Class 01 || টেকসই উন্নয়ন অভীষ্ট", duration: "Recorded", type: "youtube", src: "https://youtu.be/qBbV8WhUiaU?si=mzXE9MlTNQveyZLp", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l10_2", title: "Class 02 || টেকসই উন্নয়ন অভীষ্ট", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/3Eheo7J-qTk?si=KGaPgtmSLBHp8rcp", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch11",
        title: "অধ্যায় ১১: বাংলাদেশের জাতীয় সম্পদ ও অর্থনৈতিক ব্যবস্থা",
        posterText: "জাতীয় সম্পদ ও অর্থনৈতিক ব্যবস্থা LIVE CLASS",
        lectures: [
          { id: "bgs_l11_1", title: "Class 01 || জাতীয় সম্পদ", duration: "Recorded", type: "youtube", src: "https://youtu.be/wMFn5Nbt2m4?si=284DjfxD4lhhVRRr", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l11_2", title: "Class 02 || জাতীয় সম্পদ", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/_5d_AcVh6PA?si=9TAPnjuuxdyvU59d", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch12",
        title: "অধ্যায় ১২: বাংলাদেশের অর্থনৈতিক সূচক ও বৈশিষ্ট্য",
        posterText: "অর্থনৈতিক সূচক ও বৈশিষ্ট্য LIVE CLASS",
        lectures: [
          { id: "bgs_l12_1", title: "Class 01 || অর্থনৈতিক সূচক", duration: "Recorded", type: "youtube", src: "https://youtu.be/ZLoN-KMokqU?si=RQBb7ykCo2Y5T8UA", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l12_2", title: "Class 02 || অর্থনৈতিক সূচক", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/SJI2JPcjfeI?si=OwDOQrDs2QV2IyKv", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch13",
        title: "অধ্যায় ১৩: বাংলাদেশ সরকারের অর্থ ও ব্যাংক ব্যবস্থা",
        posterText: "অর্থ ও ব্যাংক ব্যবস্থা LIVE CLASS",
        lectures: [
          { id: "bgs_l13_1", title: "Class 01 || অর্থ ও ব্যাংক ব্যবস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/DyYwTN6Al0E?si=JtHtDQHsJwnl22B8", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l13_2", title: "Class 02 || অর্থ ও ব্যাংক ব্যবস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/YwTnmPg5wA8?si=XThJhjCeT6L8l9Ae", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch14",
        title: "অধ্যায় ১৪: বাংলাদেশের সামাজিক পরিবর্তন",
        posterText: "সামাজিক পরিবর্তন LIVE CLASS",
        lectures: [
          { id: "bgs_l14_1", title: "Class 01 || সামাজিক পরিবর্তন", duration: "Recorded", type: "youtube", src: "https://youtu.be/fIqjuS0VJng?si=s4LibMmAiss9IBSm", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bgs_l14_2", title: "Class 02 || সামাজিক পরিবর্তন", duration: "Recorded", type: "youtube", src: "https://youtu.be/Sq60-Gy367A?si=l47AbQCh4mw9lOmS", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bgs_ch15",
        title: "অধ্যায় ১৫: বাংলাদেশের সামাজিক সমস্যা ও প্রতিকার",
        posterText: "সামাজিক সমস্যা ও প্রতিকার LIVE CLASS",
        lectures: [
          { id: "bgs_l15_1", title: "Class 01 || সামাজিক সমস্যা ও প্রতিকার", duration: "Recorded", type: "youtube", src: "https://youtu.be/FFpPkuwuttw?si=oAa9WNzk9h-IZ2A_", slideUrl: "", poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  },
  {
    id: "phy",
    title: "Physics",
    badge: "SSC 27",
    subtitle: "Complete Physics Course",
    posterText: "পদার্থবিজ্ঞান FULL SYLLABUS",
    chapters: [
      {
        id: "phy_ch1",
        title: "অধ্যায় ১: ভৌত রাশি ও পরিমাপ",
        posterText: "ভৌত রাশি ও পরিমাপ LIVE CLASS",
        lectures: [
          { id: "phy_l1_1", title: "Lecture-01 || ভৌত রাশি ও পরিমাপ", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch2",
        title: "অধ্যায় ২: গতি",
        posterText: "গতি LIVE CLASS",
        lectures: [
          { id: "phy_l2_1", title: "Lecture-01 || গতি", duration: "Recorded", type: "youtube", src: "https://youtu.be/vFjQYL1llgI?si=ZUx18fobJnL6T3q8", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch3",
        title: "অধ্যায় ৩: বল",
        posterText: "বল LIVE CLASS",
        lectures: [
          { id: "phy_l3_1", title: "Lecture-01 || বল", duration: "Recorded", type: "youtube", src: "https://youtu.be/oNu0dkKO9bE?si=uKO6nc0UNg7DkaLQ", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch4",
        title: "অধ্যায় ৪: কাজ, ক্ষমতা ও শক্তি",
        posterText: "কাজ, ক্ষমতা ও শক্তি LIVE CLASS",
        lectures: [
          { id: "phy_l4_1", title: "Lecture-01 || কাজ, ক্ষমতা ও শক্তি", duration: "Recorded", type: "youtube", src: "https://youtu.be/wvm2Vg7OR_8?si=axQ-x75HYdlNJAcz", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch5",
        title: "অধ্যায় ৫: পদার্থের অবস্থা ও চাপ",
        posterText: "পদার্থের অবস্থা ও চাপ LIVE CLASS",
        lectures: [
          { id: "phy_l5_1", title: "Lecture-01 || পদার্থের অবস্থা ও চাপ", duration: "Recorded", type: "youtube", src: "https://youtu.be/l3ey_Rq15BY?si=UmdNK1Y2TadHEbXz", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch6",
        title: "অধ্যায় ৬: বস্তুর ওপর তাপের প্রভাব",
        posterText: "বস্তুর ওপর তাপের প্রভাব LIVE CLASS",
        lectures: [
          { id: "phy_l6_1", title: "Lecture-01 || বস্তুর ওপর তাপের প্রভাব", duration: "Recorded", type: "youtube", src: "https://youtu.be/FWK8ip-Uq2o?si=egtNqdNv9fWsz5rU", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch7",
        title: "অধ্যায় ৭: তরঙ্গ ও শব্দ",
        posterText: "তরঙ্গ ও শব্দ LIVE CLASS",
        lectures: [
          { id: "phy_l7_1", title: "Lecture-01 || তরঙ্গ ও শব্দ", duration: "Recorded", type: "youtube", src: "https://youtu.be/eUFCiLSfhu0?si=TShGjTltuZcIqZb3", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch8",
        title: "অধ্যায় ৮: আলোর প্রতিফলন",
        posterText: "আলোর প্রতিফলন LIVE CLASS",
        lectures: [
          { id: "phy_l8_1", title: "Lecture-01 || আলোর প্রতিফলন", duration: "Recorded", type: "youtube", src: "https://youtu.be/Zz758UxOKL8?si=W9oSVi6gPprMkHrL", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch9",
        title: "অধ্যায় ৯: আলোর প্রতিসরণ",
        posterText: "আলোর প্রতিসরণ LIVE CLASS",
        lectures: [
          { id: "phy_l9_1", title: "Lecture-01 || আলোর প্রতিসরণ", duration: "Recorded", type: "youtube", src: "https://youtu.be/hlaB0wxaV-Y?si=X4IaY5JlzsDeB0hm", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch10",
        title: "অধ্যায় ১০: স্থির তড়িৎ",
        posterText: "স্থির তড়িৎ LIVE CLASS",
        lectures: [
          { id: "phy_l10_1", title: "Lecture-01 || স্থির তড়িৎ", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch11",
        title: "অধ্যায় ১১: চল তড়িৎ",
        posterText: "চল বিদ্যুৎ LIVE CLASS",
        lectures: [
          { id: "phy_l11_1", title: "Lecture-01 || চল তড়িৎ", duration: "Recorded", type: "youtube", src: "https://youtu.be/MWlyyZuCKtI?si=mwLHzVHti0VolW5Q", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch12",
        title: "অধ্যায় ১২: বিদ্যুতের চৌম্বক ক্রিয়া",
        posterText: "বিদ্যুতের চৌম্বক ক্রিয়া LIVE CLASS",
        lectures: [
          { id: "phy_l12_1", title: "Lecture-01 || বিদ্যুতের চৌম্বক ক্রিয়া", duration: "Recorded", type: "youtube", src: "https://youtu.be/IkzVyyxFMNA?si=ueSBwpsOiXgigrim", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "phy_ch13",
        title: "অধ্যায় ১৩: আধুনিক পদার্থবিজ্ঞান ও ইলেকট্রনিক্স",
        posterText: "তেজস্ক্রিয়তা ও ইলেকট্রনিক্স LIVE CLASS",
        lectures: [
          { id: "phy_l13_1", title: "Lecture-01 || আধুনিক পদার্থবিজ্ঞান ও ইলেকট্রনিক্স", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  },
  {
    id: "chem",
    title: "Chemistry",
    badge: "SSC 27",
    subtitle: "Complete Chemistry Course",
    posterText: "রসায়ন FULL SYLLABUS",
    chapters: [
      {
        id: "chem_ch1",
        title: "অধ্যায় ১: রসায়নের ধারণা",
        posterText: "রসায়নের ধারণা LIVE CLASS",
        lectures: [
          { id: "chem_l1", title: "Lecture-01 || রসায়নের ধারণা", duration: "Recorded", type: "youtube", src: "https://youtu.be/6iJl4deznNo?si=0M_UpHbp-1LxxgCj", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch2",
        title: "অধ্যায় ২: পদার্থের অবস্থা",
        posterText: "পদার্থের অবস্থা LIVE CLASS",
        lectures: [
          { id: "chem_l2", title: "Lecture-01 || পদার্থের অবস্থা", duration: "Recorded", type: "youtube", src: "https://youtu.be/pXH34n1TPKI?si=5S9GGa7lMdnM7jim", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch3",
        title: "অধ্যায় ৩: পদার্থের গঠন",
        posterText: "পদার্থের গঠন LIVE CLASS",
        lectures: [
          { id: "chem_l3", title: "Lecture-01 || পদার্থের গঠন", duration: "Recorded", type: "youtube", src: "https://youtu.be/ca28Ua7fyi4?si=XjVFXo6zFczrGGbx", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch4",
        title: "অধ্যায় ৪: পর্যায় সারণি",
        posterText: "পর্যায় সারণি LIVE CLASS",
        lectures: [
          { id: "chem_l4", title: "Lecture-01 || পর্যায় সারণি", duration: "Recorded", type: "youtube", src: "https://youtu.be/4TcwBQQzYXA?si=1aOiwRyOGZuj2A2S", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch5",
        title: "অধ্যায় ৫: রাসায়নিক বন্ধন",
        posterText: "রাসায়নিক বন্ধন LIVE CLASS",
        lectures: [
          { id: "chem_l5", title: "Lecture-01 || রাসায়নিক বন্ধন", duration: "Recorded", type: "youtube", src: "https://youtu.be/XhQtgNMafGg?si=hbQAjJT43Uh7zUlD", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch6",
        title: "অধ্যায় ৬: মোলের ধারণা ও রাসায়নিক গণনা",
        posterText: "মোলের ধারণা LIVE CLASS",
        lectures: [
          { id: "chem_l6", title: "Lecture-01 || মোলের ধারণা ও রাসায়নিক গণনা", duration: "Recorded", type: "youtube", src: "https://youtu.be/8UZu17YXVUU?si=0ADKDRhVziHYKdLq", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch7",
        title: "অধ্যায় ৭: রাসায়নিক বিক্রিয়া",
        posterText: "রাসায়নিক বিক্রিয়া LIVE CLASS",
        lectures: [
          { id: "chem_l7", title: "Lecture-01 || রাসায়নিক বিক্রিয়া", duration: "Recorded", type: "youtube", src: "https://youtu.be/5XQyx6TynnQ?si=ZNZJncCRq2MHyKF3", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch8",
        title: "অধ্যায় ৮: রসায়ন ও শক্তি",
        posterText: "রসায়ন ও শক্তি LIVE CLASS",
        lectures: [
          { id: "chem_l8", title: "Lecture-01 || রসায়ন ও শক্তি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch9",
        title: "অধ্যায় ৯: এসিড-ক্ষার সমতা",
        posterText: "এসিড-ক্ষার সমতা LIVE CLASS",
        lectures: [
          { id: "chem_l9", title: "Lecture-01 || এসিড-ক্ষার সমতা", duration: "Recorded", type: "youtube", src: "https://youtu.be/6Hm1BWr31R8?si=_QmbKkD8hWvvxomV", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch10",
        title: "অধ্যায় ১০: খনিজ সম্পদ: ধাতু-অধাতু",
        posterText: "খনিজ সম্পদ: ধাতু-অধাতু LIVE CLASS",
        lectures: [
          { id: "chem_l10", title: "Lecture-01 || খনিজ সম্পদ: ধাতু-অধাতু", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch11",
        title: "অধ্যায় ১১: খনিজ সম্পদ: জীবাশ্ম",
        posterText: "খনিজ সম্পদ: জীবাশ্ম LIVE CLASS",
        lectures: [
          { id: "chem_l11", title: "Lecture-01 || খনিজ সম্পদ: জীবাশ্ম", duration: "Recorded", type: "youtube", src: "https://youtu.be/_hRltTzNBe8?si=-wgZYoy66YnSDhHS", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch12",
        title: "অধ্যায় ১২: আমাদের জীবনে রসায়ন",
        posterText: "আমাদের জীবনে রসায়ন LIVE CLASS",
        lectures: [
          { id: "chem_l12", title: "Lecture-01 || আমাদের জীবনে রসায়ন", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/RDC1POD7QiI?si=lMGsCdmlXCZOKUnV", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "chem_ch13",
        title: "অধ্যায় ১৩: পরিবেশ রসায়ন",
        posterText: "পরিবেশ রসায়ন LIVE CLASS",
        lectures: [
          { id: "chem_l13", title: "Lecture-01 || পরিবেশ রসায়ন", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  },
  {
    id: "bio",
    title: "Biology",
    badge: "SSC 27",
    subtitle: "Complete Biology Course",
    posterText: "জীববিজ্ঞান FULL SYLLABUS",
    chapters: [
      {
        id: "bio_ch1",
        title: "অধ্যায় ১: জীবন পাঠ",
        posterText: "জীবন পাঠ LIVE CLASS",
        lectures: [
          { id: "bio_l1", title: "Lecture-01 || জীবন পাঠ", duration: "Recorded", type: "youtube", src: "https://youtu.be/zin7sDiHlYw?si=V5gzG5uThOawSVyB", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch2",
        title: "অধ্যায় ২: জীবকোষ ও টিস্যু",
        posterText: "জীবকোষ ও টিস্যু LIVE CLASS",
        lectures: [
          { id: "bio_l2", title: "Lecture-01 || জীবকোষ ও টিস্যু", duration: "Recorded", type: "youtube", src: "https://youtu.be/wItEyxiLeKw?si=hJNREwztCM8VXaMX", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch3",
        title: "অধ্যায় ৩: কোষ বিভাজন",
        posterText: "কোষ বিভাজন LIVE CLASS",
        lectures: [
          { id: "bio_l3", title: "Lecture-01 || কোষ বিভাজন", duration: "Recorded", type: "youtube", src: "https://youtu.be/zjIKIvAH3z0?si=ZSVA5guSnWeiBJXT", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch4",
        title: "অধ্যায় ৪: জীবনীশক্তি",
        posterText: "জীবনীশক্তি LIVE CLASS",
        lectures: [
          { id: "bio_l4", title: "Lecture-01 || জীবনীশক্তি", duration: "Recorded", type: "youtube", src: "https://youtu.be/5yLxIgavhiQ?si=Jtz0kvzsrCkDBvXc", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch5",
        title: "অধ্যায় ৫: খাদ্য, পুষ্টি এবং পরিপাক",
        posterText: "খাদ্য, পুষ্টি এবং পরিপাক LIVE CLASS",
        lectures: [
          { id: "bio_l5_1", title: "Lecture-01 || খাদ্য, পুষ্টি এবং পরিপাক (Part 1)", duration: "Recorded", type: "youtube", src: "https://youtu.be/Mhjc56u5JR0?si=IpMCrw1ZA4LDCENf", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" },
          { id: "bio_l5_2", title: "Lecture-02 || খাদ্য, পুষ্টি এবং পরিপাক (Part 2)", duration: "Recorded", type: "youtube", src: "https://youtu.be/pfVRC1JHCJI?si=UywEv-qLGMKW_MRI", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch6",
        title: "অধ্যায় ৬: জীবে পরিবহন",
        posterText: "জীবে পরিবহন LIVE CLASS",
        lectures: [
          { id: "bio_l6", title: "Lecture-01 || জীবে পরিবহন", duration: "Recorded", type: "youtube", src: "https://youtu.be/s63hxJhm4dg?si=bq5SNJ0wA_yN9JVv", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch7",
        title: "অধ্যায় ৭: গ্যাসীয় বিনিময়",
        posterText: "গ্যাসীয় বিনিময় LIVE CLASS",
        lectures: [
          { id: "bio_l7", title: "Lecture-01 || গ্যাসীয় বিনিময়", duration: "Recorded", type: "youtube", src: "https://youtu.be/Ue4r78KXaoE?si=BmXVEzeulU97PFWw", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch8",
        title: "অধ্যায় ৮: রেচন প্রক্রিয়া",
        posterText: "রেচন প্রক্রিয়া LIVE CLASS",
        lectures: [
          { id: "bio_l8", title: "Lecture-01 || রেচন প্রক্রিয়া", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/EYV6_COsEa8?si=ZE4ZYmJE5kLJCT8x", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch9",
        title: "অধ্যায় ৯: দৃঢ়তা প্রদান ও চলন",
        posterText: "দৃঢ়তা প্রদান ও চলন LIVE CLASS",
        lectures: [
          { id: "bio_l9", title: "Lecture-01 || দৃঢ়তা প্রদান ও চলন", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/YuKXioJ_xn0?si=MN8rxN7VltpfS0Lw", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch10",
        title: "অধ্যায় ১০: সমন্বয়",
        posterText: "সমন্বয় LIVE CLASS",
        lectures: [
          { id: "bio_l10", title: "Lecture-01 || সমন্বয়", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch11",
        title: "অধ্যায় ১১: जीवों प्रजनन् (জীবের প্রজনন)",
        posterText: "জীবের প্রজনন LIVE CLASS",
        lectures: [
          { id: "bio_l11", title: "Lecture-01 || জীবের প্রজনন", duration: "Recorded", type: "youtube", src: "https://youtu.be/y_3HzkdW6Rk?si=JQG0t7_u7440BR51", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch12",
        title: "অধ্যায় ১২: জীবের বংশবৃদ্ধি ও বিবর্তন",
        posterText: "জীবের বংশবৃদ্ধি ও বিবর্তন LIVE CLASS",
        lectures: [
          { id: "bio_l12", title: "Lecture-01 || জীবের বংশবৃদ্ধি ও বিবর্তন", duration: "Recorded", type: "youtube", src: "https://youtu.be/hz-mQGagIq8?si=PKBloWO9x9aG_ZVS", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch13",
        title: "অধ্যায় ১৩: জীবের পরিবেশ",
        posterText: "জীবের পরিবেশ LIVE CLASS",
        lectures: [
          { id: "bio_l13", title: "Lecture-01 || জীবের পরিবেশ", duration: "Recorded", type: "youtube", src: "https://youtu.be/gujUtx0lGvY?si=MJvkvlzkJZwjP_cm", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "bio_ch14",
        title: "অধ্যায় ১৪: জীবপ্রযুক্তি",
        posterText: "জীবপ্রযুক্তি LIVE CLASS",
        lectures: [
          { id: "bio_l14", title: "Lecture-01 || জীবপ্রযুক্তি", duration: "Recorded", type: "youtube", src: "https://youtu.be/E1c_Tfz2RLs?si=0S3Gls086ZQCt-7m", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  },
  {
    id: "gmath",
    title: "General Math",
    badge: "SSC 27",
    subtitle: "Complete Math Course",
    posterText: "সাধারণ গণিত FULL SYLLABUS",
    chapters: [
      {
        id: "gmath_ch1",
        title: "অধ্যায় ১: বাস্তব সংখ্যা",
        posterText: "বাস্তব সংখ্যা LIVE CLASS",
        lectures: [
          { id: "gmath_l1", title: "Lecture-01 || বাস্তব সংখ্যা", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch2",
        title: "অধ্যায় ২: সেট ও ফাংশন",
        posterText: "সেট ও ফাংশন LIVE CLASS",
        lectures: [
          { id: "gmath_l2", title: "Lecture-01 || সেট ও ফাংশন", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/live/-f12jTkV6wQ?si=NNpZ-oveWzlRZUcB", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch3",
        title: "অধ্যায় ৩: বীজগণিতীয় রাশি",
        posterText: "বীজগণিতীয় রাশি LIVE CLASS",
        lectures: [
          { id: "gmath_l3", title: "Lecture-01 || বীজগণিতীয় রাশি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch4",
        title: "অধ্যায় ৪: সূচক ও লগারিদম",
        posterText: "সূচক ও লগারিদম LIVE CLASS",
        lectures: [
          { id: "gmath_l4", title: "Lecture-01 || সূচক ও লগারিদম", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch5",
        title: "অধ্যায় ৫: এক চলকবিশিষ্ট সমীকরণ",
        posterText: "এক চলকবিশিষ্ট সমীকরণ LIVE CLASS",
        lectures: [
          { id: "gmath_l5", title: "Lecture-01 || এক চলকবিশিষ্ট সমীকরণ", duration: "Recorded", type: "youtube", src: "https://youtu.be/bxVSzdgu-tA?si=JCBzqZ89TvWD8oSD", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch6",
        title: "অধ্যায় ৬: রেখা, কোণ ও ত্রিভুজ",
        posterText: "রেখা, কোণ ও ত্রিভুজ LIVE CLASS",
        lectures: [
          { id: "gmath_l6", title: "Lecture-01 || রেখা, কোণ ও ত্রিভুজ", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch7",
        title: "অধ্যায় ৭: ব্যবহারিক জ্যামিতি",
        posterText: "ব্যবহারিক জ্যামিতি LIVE CLASS",
        lectures: [
          { id: "gmath_l7", title: "Lecture-01 || ব্যবহারিক জ্যামিতি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch8",
        title: "অধ্যায় ৮: বৃত্ত",
        posterText: "বৃত্ত LIVE CLASS",
        lectures: [
          { id: "gmath_l8", title: "Lecture-01 || বৃত্ত", duration: "Recorded", type: "youtube", src: "https://youtu.be/Yy5CV7zUQ38?si=yeSjNUqIMU_ZiMsa", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch9",
        title: "অধ্যায় ৯: ত্রিকোণমিতিক অনুপাত",
        posterText: "ত্রিকোণমিতিক অনুপাত LIVE CLASS",
        lectures: [
          { id: "gmath_l9", title: "Lecture-01 || ত্রিকোণমিতিক অনুপাত", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch10",
        title: "অধ্যায় ১০: দূরত্ব ও উচ্চতা",
        posterText: "দূরত্ব ও উচ্চতা LIVE CLASS",
        lectures: [
          { id: "gmath_l10", title: "Lecture-01 || দূরত্ব ও উচ্চতা", duration: "Recorded", type: "youtube", src: "https://youtu.be/IEm6VGQj51o?si=-HPnTVivX9G1c3wf", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch11",
        title: "অধ্যায় ১১: বীজগণিতীয় অনুপাত ও সমানুপাত",
        posterText: "বীজগণিতীয় অনুপাত LIVE CLASS",
        lectures: [
          { id: "gmath_l11", title: "Lecture-01 || বীজগণিতীয় অনুপাত ও সমানুপাত", duration: "Recorded", type: "youtube", src: "https://youtu.be/ZsUnVFSerLk?si=6oNQRYjJPfmiBAFs", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch12",
        title: "অধ্যায় ১২: দুই চলকবিশিষ্ট সরল সহসমীকরণ",
        posterText: "সরল সহসমীকরণ LIVE CLASS",
        lectures: [
          { id: "gmath_l12", title: "Lecture-01 || দুই চলকবিশিষ্ট সরল সহসমীকরণ", duration: "Recorded", type: "youtube", src: "https://youtu.be/1zib6fqvmeU?si=oviCp8hoGJttV8Fm", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch13",
        title: "অধ্যায় ১৩: সসীম ধারা",
        posterText: "সসীম ধারা LIVE CLASS",
        lectures: [
          { id: "gmath_l13", title: "Lecture-01 || সসীম ধারা", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch14",
        title: "অধ্যায় ১৪: অনুপাত, সদৃশতা ও প্রতিসমতা",
        posterText: "অনুপাত ও প্রতিসমতা LIVE CLASS",
        lectures: [
          { id: "gmath_l14", title: "Lecture-01 || অনুপাত, সদৃশতা ও প্রতিসমতা", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch15",
        title: "অধ্যায় ১৫: ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য",
        posterText: "ক্ষেত্রফল উপপাদ্য LIVE CLASS",
        lectures: [
          { id: "gmath_l15", title: "Lecture-01 || ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch16",
        title: "অধ্যায় ১৬: পরিমিতি",
        posterText: "পরিমিতি LIVE CLASS",
        lectures: [
          { id: "gmath_l16", title: "Lecture-01 || পরিমিতি", duration: "Recorded", type: "youtube", src: "https://youtu.be/wIFSdealX9k?si=_bIe-8E01g3T5OP7", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "gmath_ch17",
        title: "অধ্যায় ১৭: পরিসংখ্যান",
        posterText: "পরিসংখ্যান LIVE CLASS",
        lectures: [
          { id: "gmath_l17", title: "Lecture-01 || পরিসংখ্যান", duration: "Recorded", type: "youtube", src: "https://youtu.be/Fcc-8tlAn-4?si=z07hAgu7XArMvmys", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  },
  {
    id: "hmath",
    title: "Higher Math",
    badge: "SSC 27",
    subtitle: "Complete Higher Math Course",
    posterText: "উচ্চতর গণিত FULL SYLLABUS",
    chapters: [
      {
        id: "hmath_ch1",
        title: "অধ্যায় ১: সেট ও ফাংশন",
        posterText: "সেট ও ফাংশন LIVE CLASS",
        lectures: [
          { id: "hmath_l1", title: "Lecture-01 || সেট ও ফাংশন", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch2",
        title: "অধ্যায় ২: বীজগণিতীয় রাশি",
        posterText: "বীজগণিতীয় রাশি LIVE CLASS",
        lectures: [
          { id: "hmath_l2", title: "Lecture-01 || বীজগণিতীয় রাশি", duration: "Recorded", type: "youtube", src: "https://youtu.be/o6hJQIU1V20?si=tyugvjiOWq-oBjWP", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch3",
        title: "অধ্যায় ৩: জ্যামিতি",
        posterText: "জ্যামিতি LIVE CLASS",
        lectures: [
          { id: "hmath_l3", title: "Lecture-01 || জ্যামিতি", duration: "Recorded", type: "youtube", src: "https://youtu.be/U1iT1EpYRwA?si=GMxJgRvgoHDcJp-o", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch4",
        title: "অধ্যায় ৪: জ্যামিতিক অঙ্কন",
        posterText: "জ্যামিতিক অঙ্কন LIVE CLASS",
        lectures: [
          { id: "hmath_l4", title: "Lecture-01 || জ্যামিতিক অঙ্কন", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch5",
        title: "অধ্যায় ৫: সমীকরণ",
        posterText: "সমীকরণ LIVE CLASS",
        lectures: [
          { id: "hmath_l5", title: "Lecture-01 || সমীকরণ", duration: "Recorded", type: "youtube", src: "https://youtu.be/CAYdCCgS2Pc?si=S0Z2lvJ-7TIUI1Fe", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch6",
        title: "অধ্যায় ৬: অসমতা",
        posterText: "অসমতা LIVE CLASS",
        lectures: [
          { id: "hmath_l6", title: "Lecture-01 || অসমতা", duration: "Recorded", type: "youtube", src: "https://youtu.be/ZRc6B1fMOdU?si=H2LDRri1PAWZUGdN", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch7",
        title: "অধ্যায় ৭: অসীম ধারা",
        posterText: "অসীম ধারা LIVE CLASS",
        lectures: [
          { id: "hmath_l7", title: "Lecture-01 || অসীম ধারা", duration: "Recorded", type: "youtube", src: "https://youtu.be/RlZ0x87GkRM?si=UwL9zZKNzI4MBGHi", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch8",
        title: "অধ্যায় ৮: ত্রিকোণমিতি",
        posterText: "ত্রিকোণমিতি LIVE CLASS",
        lectures: [
          { id: "hmath_l8", title: "Lecture-01 || ত্রিকোণমিতি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch9",
        title: "অধ্যায় ৯: সূচকীয় ও লগারিদমীয় ফাংশন",
        posterText: "সূচকীয় ও লগারিদমীয় ফাংশন LIVE CLASS",
        lectures: [
          { id: "hmath_l9", title: "Lecture-01 || সূচকীয় ও লগারিদমীয় ফাংশন", duration: "Recorded", type: "youtube", src: "https://youtu.be/_0gOaeS7liY?si=dMCkaUA8dEsegyDk", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch10",
        title: "অধ্যায় ১০: দ্বিপদী বিস্তৃতি",
        posterText: "দ্বিপদী বিস্তৃতি LIVE CLASS",
        lectures: [
          { id: "hmath_l10", title: "Lecture-01 || দ্বিপদী বিস্তৃতি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch11",
        title: "অধ্যায় ১১: স্থানাঙ্ক জ্যামিতি",
        posterText: "স্থানাঙ্ক জ্যামিতি LIVE CLASS",
        lectures: [
          { id: "hmath_l11", title: "Lecture-01 || স্থানাঙ্ক জ্যামিতি", duration: "Recorded", type: "youtube", src: "https://youtu.be/EDqEJ7MWBaU?si=sj23TGjmmRZQ4x5p", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch12",
        title: "অধ্যায় ১২: সমতলীয় ভেক্টর",
        posterText: "সমতলীয় ভেক্টর LIVE CLASS",
        lectures: [
          { id: "hmath_l12", title: "Lecture-01 || সমতলীয় ভেক্টর", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch13",
        title: "অধ্যায় ১৩: ঘন জ্যামিতি",
        posterText: "ঘন জ্যামিতি LIVE CLASS",
        lectures: [
          { id: "hmath_l13", title: "Lecture-01 || ঘন জ্যামিতি", duration: "Upcoming", type: "youtube", src: "", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      },
      {
        id: "hmath_ch14",
        title: "অধ্যায় ১৪: সম্ভাবনা",
        posterText: "সম্ভাবনা LIVE CLASS",
        lectures: [
          { id: "hmath_l14", title: "Lecture-01 || সম্ভাবনা", duration: "Recorded", type: "youtube", src: "https://youtu.be/epEgtfOt6xM?si=xzdSieLagDA3qEI1", slideUrl: commonSlideUrl, poster: "https://img.youtube.com/vi/default/mqdefault.jpg" }
        ]
      }
    ]
  }
];

const DATA = {
  courses: [
    // ── SSC SECTION ──
    {
      id: "mtm1_ssc27",
      title: "MTM 1.0 SSC 27",
      badge: "SSC 27",
      section: "SSC",
      instructor: "MOMIT",
      poster: "./images/mtm_poster.jpg",
      subjects: mtmSubjects
    },
    {
      id: "rm_redwan_method",
      title: "RM / REDWAN METHOD",
      badge: "RM PLATFORM",
      section: "SSC",
      instructor: "REDWAN HUSHEN",
      poster: "./images/rm_poster.jpg",
      batches: [
        {
          id: "b2p",
          title: "Basic to Pro (B2P)",
          badge: "B2P Batch",
          subtitle: "Complete Foundation to Advanced Masterclass Batch",
          posterText: "BASIC TO PRO (B2P)",
          poster: "./images/rm_poster.jpg",
          subjects: [
            {
              id: "ict_rm",
              title: "ICT",
              badge: "B2P",
              subtitle: "Information and Communication Technology",
              posterText: "ICT FULL SYLLABUS",
              chapters: [
                {
                  id: "ict_ch1",
                  title: "অধ্যায় ১",
                  posterText: "অধ্যায় ১ LIVE CLASS",
                  lectures: [
                    { id: "ict_l1_1", title: "Class 01 || অধ্যায় ১", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/17e3ccd5-cece-4c01-b9a9-b95eeac49c1f/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1RQN0DlXzJJXVs3c2JSJG1TFU5NCDCYWS/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l1_2", title: "Class 02 || অধ্যায় ১", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/aae4fa64-b4e0-4946-93e8-3a9e34dc86ca/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1PHpVGYfxTheZ1M8NCl2owO2ebWHAbzyv/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l1_3", title: "Class 03 || অধ্যায় ১", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/67cc4876-060f-4fee-ab26-19d17927c9f7/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1hX2GlKBmeriRVFSUuWlu6smvcZ0D3b3J/view?usp=sharing", poster: "./images/rm_poster.jpg" }
                  ]
                },
                {
                  id: "ict_ch2",
                  title: "অধ্যায় ২",
                  posterText: "অধ্যায় ২ LIVE CLASS",
                  lectures: [
                    { id: "ict_l2_1", title: "Class 01 || অধ্যায় ২", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/4a785e32-63b3-4abc-99d6-d84fbff94670/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1qmcx9uDBWtAzwUyA8nsG3QBGs5zvyEHS/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l2_2", title: "Class 02 || অধ্যায় ২", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/678871ad-c757-4698-8875-a46cd7eef550/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1qmcx9uDBWtAzwUyA8nsG3QBGs5zvyEHS/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l2_3", title: "Class 03 || অধ্যায় ২", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/6f7ce44a-3c12-480f-af99-9b3cc3197f50/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/18t_A4ryLRDJWj3TbcHeJPKDFVkyAxurW/view", poster: "./images/rm_poster.jpg" }
                  ]
                },
                {
                  id: "ict_ch3",
                  title: "অধ্যায় ৩",
                  posterText: "অধ্যায় ৩ LIVE CLASS",
                  lectures: [
                    { id: "ict_l3_1", title: "Class 01 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/865564f9-32d9-4436-a9e9-aa0a48f6d245/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1sLKME5j3HtnIi0HsKh-5hjdGZxKXKO-Q/view?usp=sharing", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_2", title: "Class 02 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/7d802285-9fbf-4b22-a198-4312b4e1ff99/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1fZ3o_edjZEn-nLO0An3RBU5zl9FsTT8n/view?usp=sharing", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_3", title: "Class 03 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/65af1b52-0073-4e10-9b57-3d8843223a99/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1Vg5AWlgKQG2mviSQpsulMpWxqvwAqqUR/view?usp=sharing", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_4", title: "Class 04 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/b8c30894-186e-461d-b8c1-cf5f76582e35/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1fDJ9Woyohya8rQiwJPTvAvPmZAEWjy-v/view?usp=sharing", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_5", title: "Class 05 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/e68e32d4-cfe5-4066-b09c-e1fbb912ca83/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1ytmlXM3E06OuKjCoHcH3t9cbFQ-HaAT-/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_6", title: "Class 06 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/26e29b1d-c1fc-4115-8feb-c70c484b3e1c/playlist.m3u8", slideUrl: "", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_7", title: "Class 07 || অধ্যায় ৩", duration: "Recorded", type: "hls", src: "https://vz-a3fb7c6a-b8f.b-cdn.net/2e8aa42b-e7ee-479e-974a-575be57f64f8/playlist.m3u8", slideUrl: "https://drive.google.com/file/d/1zIzIGoNRDmDF2ncYsfd8aTs4RM10d5hi/view", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_8", title: "Class 08 || অধ্যায় ৩", duration: "Recorded", type: "iframe", src: "https://iframe.mediadelivery.net/embed/503487/a39137dd-6d6e-4206-9a02-c5a03f532fee", slideUrl: "", poster: "./images/rm_poster.jpg" },
                    { id: "ict_l3_9", title: "Class 09 || অধ্যায় ৩", duration: "Recorded", type: "iframe", src: "https://iframe.mediadelivery.net/embed/503487/53368f83-ae1f-45cc-af31-6b763f5b9307", slideUrl: "", poster: "./images/rm_poster.jpg" }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "frpb",
          title: "Final Revision Premium Batch (FRPB)",
          badge: "FRPB Batch",
          subtitle: "Exclusive Final Revision & Exam Preparation Batch",
          posterText: "FINAL REVISION PREMIUM (FRPB)",
          poster: "./images/rm_poster.jpg",
          subjects: []
        }
      ]
    },

    // ── FAHAD'S TUTORIAL SECTION ──
    {
      id: "fahads_tutorial",
      title: "Fahad's Tutorial",
      badge: "SSC 27 FAHAD",
      section: "SSC",
      instructor: "FAHAD SIR & TEAM",
      poster: "./images/ft_poster.jpg",
      subjects: [
        {
          id: "bangla1_ft",
          title: "বাংলা ১ম পত্র",
          badge: "SSC 27",
          subtitle: "Bangla 1st Paper (গদ্য ও কবিতা সমগ্র)",
          posterText: "বাংলা ১ম পত্র FULL SYLLABUS",
          poster: "./images/ft_poster.jpg",
          chapters: [
            {
              id: "ft_goddo",
              title: "গদ্য (Prose)",
              posterText: "গদ্য LIVE & RECORDED CLASSES",
              lectures: [
                { id: "ft_g_1", title: "Class 01 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/s_hcGuPnFP8", slideUrl: "", poster: "https://img.youtube.com/vi/s_hcGuPnFP8/hqdefault.jpg" },
                { id: "ft_g_2", title: "Class 02 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/3vZ1ofyC9XI", slideUrl: "", poster: "https://img.youtube.com/vi/3vZ1ofyC9XI/hqdefault.jpg" },
                { id: "ft_g_3", title: "Class 03 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/4OrjpPICR4g", slideUrl: "", poster: "https://img.youtube.com/vi/4OrjpPICR4g/hqdefault.jpg" },
                { id: "ft_g_4", title: "Class 04 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/y83WFTl188o", slideUrl: "", poster: "https://img.youtube.com/vi/y83WFTl188o/hqdefault.jpg" },
                { id: "ft_g_5", title: "Class 05 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/Cs3gyZOw3vA", slideUrl: "", poster: "https://img.youtube.com/vi/Cs3gyZOw3vA/hqdefault.jpg" },
                { id: "ft_g_6", title: "Class 06 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/IQomVzbAB4k", slideUrl: "", poster: "https://img.youtube.com/vi/IQomVzbAB4k/hqdefault.jpg" },
                { id: "ft_g_7", title: "Class 07 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/8gB35qTAONU", slideUrl: "", poster: "https://img.youtube.com/vi/8gB35qTAONU/hqdefault.jpg" },
                { id: "ft_g_8", title: "Class 08 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/dsRfTUJPfdw", slideUrl: "", poster: "https://img.youtube.com/vi/dsRfTUJPfdw/hqdefault.jpg" },
                { id: "ft_g_9", title: "Class 09 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/Q1M_Kr97wOo", slideUrl: "", poster: "https://img.youtube.com/vi/Q1M_Kr97wOo/hqdefault.jpg" },
                { id: "ft_g_10", title: "Class 10 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/KjjA79UCeM4", slideUrl: "", poster: "https://img.youtube.com/vi/KjjA79UCeM4/hqdefault.jpg" },
                { id: "ft_g_11", title: "Class 11 || গদ্য", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/FMUe3y-HGnY", slideUrl: "", poster: "https://img.youtube.com/vi/FMUe3y-HGnY/hqdefault.jpg" }
              ]
            },
            {
              id: "ft_kobita",
              title: "কবিতা (Poem)",
              posterText: "কবিতা LIVE & RECORDED CLASSES",
              lectures: [
                { id: "ft_k_1", title: "Class 01 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/NQKzdeJ2vpk", slideUrl: "", poster: "https://img.youtube.com/vi/NQKzdeJ2vpk/hqdefault.jpg" },
                { id: "ft_k_2", title: "Class 02 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/JILTJ0kBzno", slideUrl: "", poster: "https://img.youtube.com/vi/JILTJ0kBzno/hqdefault.jpg" },
                { id: "ft_k_3", title: "Class 03 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/EbiQXVt4CLI", slideUrl: "", poster: "https://img.youtube.com/vi/EbiQXVt4CLI/hqdefault.jpg" },
                { id: "ft_k_4", title: "Class 04 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/eNs_vnQudj8", slideUrl: "", poster: "https://img.youtube.com/vi/eNs_vnQudj8/hqdefault.jpg" },
                { id: "ft_k_5", title: "Class 05 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/3hq1SPOel10", slideUrl: "", poster: "https://img.youtube.com/vi/3hq1SPOel10/hqdefault.jpg" },
                { id: "ft_k_6", title: "Class 06 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/f8_iwFijFEc", slideUrl: "", poster: "https://img.youtube.com/vi/f8_iwFijFEc/hqdefault.jpg" },
                { id: "ft_k_7", title: "Class 07 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/5_HvmtDR0Go", slideUrl: "", poster: "https://img.youtube.com/vi/5_HvmtDR0Go/hqdefault.jpg" },
                { id: "ft_k_8", title: "Class 08 || কবিতা", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/1a9FbBg7xZI", slideUrl: "", poster: "https://img.youtube.com/vi/1a9FbBg7xZI/hqdefault.jpg" }
              ]
            }
          ]
        },
        {
          id: "bangla2_ft",
          title: "বাংলা ২য় পত্র",
          badge: "SSC 27",
          subtitle: "Bangla 2nd Paper (ব্যাকরণ ও নির্মিতি)",
          posterText: "বাংলা ২য় পত্র FULL SYLLABUS",
          poster: "./images/ft_poster.jpg",
          chapters: [
            {
              id: "ft_b2_grammar",
              title: "ব্যাকরণ ও নির্মিতি (Grammar & Composition)",
              posterText: "বাংলা ২য় পত্র LIVE & RECORDED CLASSES",
              lectures: [
                { id: "ft_b2_1", title: "Class 01 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/WBMXkX_bf7s", slideUrl: "", poster: "https://img.youtube.com/vi/WBMXkX_bf7s/hqdefault.jpg" },
                { id: "ft_b2_2", title: "Class 02 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/-hshUAJsW3E", slideUrl: "", poster: "https://img.youtube.com/vi/-hshUAJsW3E/hqdefault.jpg" },
                { id: "ft_b2_3", title: "Class 03 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/i_SWf1fqKzI", slideUrl: "", poster: "https://img.youtube.com/vi/i_SWf1fqKzI/hqdefault.jpg" },
                { id: "ft_b2_4", title: "Class 04 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/KYEd_clOr3w", slideUrl: "", poster: "https://img.youtube.com/vi/KYEd_clOr3w/hqdefault.jpg" },
                { id: "ft_b2_5", title: "Class 05 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/tOqi5jHO-bM", slideUrl: "", poster: "https://img.youtube.com/vi/tOqi5jHO-bM/hqdefault.jpg" },
                { id: "ft_b2_6", title: "Class 06 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/1DDarbS6tYQ", slideUrl: "", poster: "https://img.youtube.com/vi/1DDarbS6tYQ/hqdefault.jpg" },
                { id: "ft_b2_7", title: "Class 07 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/iy_LvRa7CvQ", slideUrl: "", poster: "https://img.youtube.com/vi/iy_LvRa7CvQ/hqdefault.jpg" },
                { id: "ft_b2_8", title: "Class 08 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/el5UkmPxRdw", slideUrl: "", poster: "https://img.youtube.com/vi/el5UkmPxRdw/hqdefault.jpg" },
                { id: "ft_b2_9", title: "Class 09 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/EvcbGy9B1uI", slideUrl: "", poster: "https://img.youtube.com/vi/EvcbGy9B1uI/hqdefault.jpg" },
                { id: "ft_b2_10", title: "Class 10 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/pjKwh7IqhvU", slideUrl: "", poster: "https://img.youtube.com/vi/pjKwh7IqhvU/hqdefault.jpg" },
                { id: "ft_b2_11", title: "Class 11 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/QFFxZUKp42s", slideUrl: "", poster: "https://img.youtube.com/vi/QFFxZUKp42s/hqdefault.jpg" },
                { id: "ft_b2_12", title: "Class 12 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/uwY-W7keai4", slideUrl: "", poster: "https://img.youtube.com/vi/uwY-W7keai4/hqdefault.jpg" },
                { id: "ft_b2_13", title: "Class 13 || বাংলা ২য় পত্র", duration: "Recorded", type: "youtube", src: "https://www.youtube.com/embed/zg9U5_eqCfA", slideUrl: "", poster: "https://img.youtube.com/vi/zg9U5_eqCfA/hqdefault.jpg" }
              ]
            }
          ]
        }
      ]
    },

    // ── HSC SECTION ──
    {
      id: "hsc_coming_soon",
      title: "HSC Platform",
      badge: "HSC 26",
      section: "HSC",
      instructor: "Coming Soon",
      poster: "",
      comingSoon: true,
    }
  ]
};

// Explicit global attachment for cross-page compatibility
if (typeof window !== 'undefined') {
  window.DATA = DATA;
}

