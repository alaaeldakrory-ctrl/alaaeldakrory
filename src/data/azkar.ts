
// This file contains the Azkar data.
// Data has been adapted from the open-source project: https://github.com/bahaadns/fortress-of-the-muslim-en-json
// I have added 'category' and 'repetitions' fields to align with our app's needs.

export type Zikr = {
  id: number;
  category: 'morning' | 'evening' | 'sleep';
  arabic: string;
  translation: string;
  transliteration: string;
  repetitions: number;
  source: string;
};

export const azkar: Zikr[] = [
  // =================================================================
  // == Morning & Evening Azkar
  // =================================================================
  {
    id: 1,
    category: 'morning',
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ ...",
    translation: "Allah! There is no god but He - the Living, The Self-subsisting, Eternal. No slumber can seize Him Nor sleep...",
    transliteration: "Allahu la ilaha illa huwa alhayyu alqayyoomu...",
    repetitions: 1,
    source: "Surat Al-Baqarah 2:255. Whoever says this when he rises in the morning will be protected from jinns until he retires in the evening, and whoever says it when he retires in the evening will be protected from them until he rises in the morning. It was reported by Al-Hakim 1/562, who graded it as authentic and Ath-Thahabi agreed."
  },
  {
    id: 2,
    category: 'evening',
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ ...",
    translation: "Allah! There is no god but He - the Living, The Self-subsisting, Eternal. No slumber can seize Him Nor sleep...",
    transliteration: "Allahu la ilaha illa huwa alhayyu alqayyoomu...",
    repetitions: 1,
    source: "Surat Al-Baqarah 2:255. Whoever says this when he rises in the morning will be protected from jinns until he retires in the evening, and whoever says it when he retires in the evening will be protected from them until he rises in the morning. It was reported by Al-Hakim 1/562, who graded it as authentic and Ath-Thahabi agreed."
  },
  {
    id: 3,
    category: 'morning',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ...",
    translation: "Say: He is Allah, the One and Only...",
    transliteration: "Qul huwa Allahu ahad...",
    repetitions: 3,
    source: "Al-Ikhlas. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 4,
    category: 'evening',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ...",
    translation: "Say: He is Allah, the One and Only...",
    transliteration: "Qul huwa Allahu ahad...",
    repetitions: 3,
    source: "Al-Ikhlas. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 5,
    category: 'morning',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...",
    translation: "Say: I seek refuge with the Lord of the Dawn...",
    transliteration: "Qul a'udhu birabbi al-falaq...",
    repetitions: 3,
    source: "Al-Falaq. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 6,
    category: 'evening',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...",
    translation: "Say: I seek refuge with the Lord of the Dawn...",
    transliteration: "Qul a'udhu birabbi al-falaq...",
    repetitions: 3,
    source: "Al-Falaq. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 7,
    category: 'morning',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ...",
    translation: "Say: I seek refuge with the Lord and Cherisher of Mankind...",
    transliteration: "Qul a'udhu birabbi an-nas...",
    repetitions: 3,
    source: "An-Nas. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 8,
    category: 'evening',
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ...",
    translation: "Say: I seek refuge with the Lord and Cherisher of Mankind...",
    transliteration: "Qul a'udhu birabbi an-nas...",
    repetitions: 3,
    source: "An-Nas. Whoever recites these three times in the morning and in the evening, they will suffice him (as a protection) against everything. The Hadith was reported by Abu Dawud 4/322, and At-Tirmidhi 5/567. See Al-Albani's Sahih At-Tirmidhi 3/182."
  },
  {
    id: 9,
    category: 'morning',
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
    translation: "We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. There is no god but Allah, alone, without any partner. To Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this day and the good of what follows it and I take refuge in You from the evil of this day and the evil of what follows it. My Lord, I take refuge in You from laziness and senility. My Lord, I take refuge in You from torment in the Fire and punishment in the grave.",
    transliteration: "Asbahna wa-asbahal-mulku lillah walhamdu lillah la ilaha illallahu wahdahu la shareeka lah, lahul-mulku walahul-hamd wahuwa AAala kulli shay-in qadeer, rabbi as-aluka khayra ma fee hatha-alyawmi wakhayra ma baAAdahu wa-aAAoothu bika min sharri ma fee hatha-alyawmi washarri ma baAAdahu, rabbi aAAoothu bika minal-kasal wasoo-il-kibar, rabbi aAAoothu bika min AAathabin fin-nar waAAathabin fil-qabr.",
    repetitions: 1,
    source: "Muslim 4/2088"
  },
  {
    id: 10,
    category: 'evening',
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
    translation: "We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. There is no god but Allah, alone, without any partner. To Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this night and the good of what follows it and I take refuge in You from the evil of this night and the evil of what follows it. My Lord, I take refuge in You from laziness and senility. My Lord, I take refuge in You from torment in the Fire and punishment in the grave.",
    transliteration: "Amsayna wa-amsal-mulku lillah walhamdu lillah la ilaha illallahu wahdahu la shareeka lah, lahul-mulku walahul-hamd wahuwa AAala kulli shay-in qadeer, rabbi as-aluka khayra ma fee hathihil-laylah wakahyra ma baAAdaha wa-aAAoothu bika min sharri ma fee hathihil-laylah washarri ma baAAdaha, rabbi aAAoothu bika minal-kasal wasoo-il-kibar, rabbi aAAoothu bika min AAathabin fin-nar waAAathabin fil-qabr.",
    repetitions: 1,
    source: "Muslim 4/2088"
  },
  {
    id: 11,
    category: 'morning',
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.",
    translation: "O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die and unto You is our resurrection.",
    transliteration: "Allahumma bika asbahna wabika amsayna wabika nahya wabika namootu wa-ilaykan-nushoor.",
    repetitions: 1,
    source: "At-Tirmidhi 5/466"
  },
  {
    id: 12,
    category: 'evening',
    arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.",
    translation: "O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by Your leave we live and die and unto You is our return.",
    transliteration: "Allahumma bika amsayna wabika asbahna wabika nahya wabika namootu wa-ilaykal-maseer.",
    repetitions: 1,
    source: "At-Tirmidhi 5/466"
  },
  {
    id: 13,
    category: 'morning',
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
    translation: "O Allah, You are my Lord, there is none worthy of worship but You. You created me and I am your slave. I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of which I have committed. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.",
    transliteration: "Allahumma anta rabbee la ilaha illa ant, khalaqtanee wa-ana AAabduk, wa-ana AAala AAahdika wawaAAdika mas-tataAAt, aAAoothu bika min sharri ma sanaAAt, aboo-o laka biniAAmatika AAalay, wa-aboo-o bithanbee faghfir lee fa-innahu la yaghfiruth-thunooba illa ant.",
    repetitions: 1,
    source: "Whoever recites this with conviction in the evening and dies during that night shall enter Paradise, and whoever recites it with conviction in the morning and dies during that day shall enter Paradise. Al-Bukhari 7/150."
  },
  {
    id: 14,
    category: 'evening',
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
    translation: "O Allah, You are my Lord, there is none worthy of worship but You. You created me and I am your slave. I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of which I have committed. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.",
    transliteration: "Allahumma anta rabbee la ilaha illa ant, khalaqtanee wa-ana AAabduk, wa-ana AAala AAahdika wawaAAdika mas-tataAAt, aAAoothu bika min sharri ma sanaAAt, aboo-o laka biniAAmatika AAalay, wa-aboo-o bithanbee faghfir lee fa-innahu la yaghfiruth-thunooba illa ant.",
    repetitions: 1,
    source: "Whoever recites this with conviction in the evening and dies during that night shall enter Paradise, and whoever recites it with conviction in the morning and dies during that day shall enter Paradise. Al-Bukhari 7/150."
  },
  {
    id: 15,
    category: 'morning',
    arabic: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ.",
    translation: "O Allah, I have reached the morning and I call on You, the bearers of Your throne, Your angels, and all of Your creation to witness that You are Allah, there is none worthy of worship but You, alone, without partner, and that Muhammad is Your slave and Your Messenger.",
    transliteration: "Allahumma innee asbahtu oshhiduk, wa-oshhidu hamalata AAarshik, wamala-ikatak, wajameeAAa khalqik, annaka antallahu la ilaha illa ant, wahdaka la shareeka lak, wa-anna muhammadan AAabduka warasooluk.",
    repetitions: 4,
    source: "Allah will spare from the Fire whoever says this four times in the morning or evening. Abu Dawud 4/317."
  },
  {
    id: 16,
    category: 'evening',
    arabic: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ.",
    translation: "O Allah, I have reached the evening and I call on You, the bearers of Your throne, Your angels, and all of Your creation to witness that You are Allah, there is none worthy of worship but You, alone, without partner, and that Muhammad is Your slave and Your Messenger.",
    transliteration: "Allahumma innee amsaytu oshhiduk, wa-oshhidu hamalata AAarshik, wamala-ikatak, wajameeAAa khalqik, annaka antallahu la ilaha illa ant, wahdaka la shareeka lak, wa-anna muhammadan AAabduka warasooluk.",
    repetitions: 4,
    source: "Allah will spare from the Fire whoever says this four times in the morning or evening. Abu Dawud 4/317."
  },

  // =================================================================
  // == Sleep Azkar
  // =================================================================
  {
    id: 100,
    category: 'sleep',
    arabic: "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا: بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ ...بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ...بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّHِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ...",
    translation: "Cup your hands together, blow gently into them, and recite: Surah Al-Ikhlas, Surah Al-Falaq, and Surah An-Nas. Then, wipe your hands over whatever parts of your body you can reach, starting with your head, face, and the front of your body.",
    transliteration: "Bismillāhi r-raḥmāni r-raḥīm, qul huwa’llāhu aḥad... etc.",
    repetitions: 3,
    source: "Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 9/62, and Muslim 4/1723"
  },
  {
    id: 101,
    category: 'sleep',
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ ...",
    translation: "Allah! There is no god but He - the Living, The Self-subsisting, Eternal...",
    transliteration: "Allahu la ilaha illa huwa alhayyu alqayyoomu...",
    repetitions: 1,
    source: "Surat Al-Baqarah 2:255. Whoever reads this when he lies down to sleep will have a guardian from Allah remain with him and Satan will not be able to come near him until he rises in the morning. See Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 4/487."
  },
  {
    id: 102,
    category: 'sleep',
    arabic: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ ...",
    translation: "The Messenger believes in what has been sent down to him from his Lord, and (so do) the believers...",
    transliteration: "Amana alrrasoolu bima onzila ilayhi min rabbihi waalmu/minoona...",
    repetitions: 1,
    source: "Surat Al-Baqarah 2:285-286. These two verses will be sufficient for anyone who recites them at night. Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 9/94, Muslim 1/554."
  },
  {
    id: 103,
    category: 'sleep',
    arabic: "بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.",
    translation: "In Your name my Lord, I lie down and in Your name I rise, so if You should take my soul then have mercy upon it, and if You should return my soul then protect it as You protect Your righteous slaves.",
    transliteration: "Bismika rabbee wadaAAtu janbee wabika arfaAAuhu in amsakta nafsee farhamha wa-in arsaltaha fahfathha bima tahfathu bihi AAibadakas-saliheen.",
    repetitions: 1,
    source: "Al-Bukhari 11/126, Muslim 4/2084"
  },
  {
    id: 104,
    category: 'sleep',
    arabic: "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا. اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ.",
    translation: "O Allah, You have created my soul and You take it back. Unto You is its death and its life. If You give it life then protect it and if You cause it to die then forgive it. O Allah, I ask You for strength.",
    transliteration: "Allahumma innaka khalaqta nafsee wa-anta tawaffaha, laka mamatuha wamahyaha in ahyaytaha fahfathha, wa-in amattaha faghfir laha. Allahumma innee as-alukal-AAafiyah.",
    repetitions: 1,
    source: "Muslim 4/2083 and Ahmad 2/79."
  },
  {
    id: 105,
    category: 'sleep',
    arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",
    translation: "O Allah, save me from Your punishment on the day that You resurrect Your slaves.",
    transliteration: "Allahumma qinee AAathabaka yawma tabAAathu AAibadak.",
    repetitions: 3,
    source: "Abu Dawud 4/311"
  },
  {
    id: 106,
    category: 'sleep',
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",
    translation: "In Your name O Allah, I die and I live.",
    transliteration: "Bismikal-lahumma amootu wa-ahya.",
    repetitions: 1,
    source: "Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 11/113, Muslim 4/2083"
  },
  {
    id: 107,
    category: 'sleep',
    arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ.",
    translation: "Glory is to Allah (x33), and praise is to Allah (x33), and Allah is the Most Great (x34).",
    transliteration: "Subhan-Allah, Al-hamdu lillah, Allahu Akbar.",
    repetitions: 33, // Note: This is 33 of each, 34 for the last. The UI should reflect this better in the future.
    source: "Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 7/71, 11/113 Muslim 4/2091"
  },
  {
    id: 108,
    category: 'sleep',
    arabic: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ...",
    translation: "O Allah, Lord of the seven heavens and Lord of the Magnificent Throne, our Lord and Lord of all things, Splitter of the seed and the date stone, Revealer of the Tawrah, the Injeel and the Furqan, I seek refuge in You from the evil of everything that You shall seize by the forelock...",
    transliteration: "Allahumma rabbas-samawatis-sabAAi warabbal-AAarshil-AAatheem, rabbana warabba kulli shay-in, faliqal-habbi wan-nawa, wamunzilat-tawrati wal-injeeli wal-furqan, aAAoothu bika min sharri kulli shay-in anta akhithun binasiyatih...",
    repetitions: 1,
    source: "Muslim 4/2084"
  },
  {
    id: 109,
    category: 'sleep',
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.",
    translation: "All praise is for Allah, Who fed us and gave us drink, and Who is sufficient for us and has sheltered us, for how many have none to suffice them or shelter them.",
    transliteration: "Alhamdu lillahil-lathee atAAamana wasaqana, wakafana, wawaana, fakam mimman la kafiya lahu wala mu/wiya.",
    repetitions: 1,
    source: "Muslim 4/2085"
  },
  {
    id: 110,
    category: 'sleep',
    arabic: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.",
    translation: "O Allah, Knower of the unseen and the evident, Maker of the heavens and the earth, Lord of everything and its Possessor, I bear witness that there is none worthy of worship but You. I seek refuge in You from the evil of my soul and from the evil of Satan and his helpers. (I seek refuge in You) from bringing evil upon my soul and from harming any Muslim.",
    transliteration: "Allahumma AAalimal-ghaybi wash-shahadah, fatiras-samawati wal-ard, rabba kulli shay-in wamaleekah, ashhadu an la ilaha illa ant, aAAoothu bika min sharri nafsee wamin sharrish-shaytani washirkih, waan aqtarifa AAala nafsee soo-an aw ajurrahu ila muslim.",
    repetitions: 1,
    source: "Abu Dawud 4/317 and At-Tirmidhi 3/142."
  },
  {
    id: 111,
    category: 'sleep',
    arabic: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.",
    translation: "O Allah, I submit myself to You, entrust my affairs to You, turn my face to You, and lay myself down depending upon You, hoping in You and fearing You. There is no refuge, and no escape, except to You. I believe in Your Book (the Qur'an) that You revealed, and the Prophet whom You sent.",
    transliteration: "Allahumma aslamtu nafsee ilayk, wafawwadtu amree ilayk, wawahjahtu wajhee ilayk, wa-alja/tu thahree ilayk, raghbatan warahbatan ilayk, la malja-a wala manja minka illa ilayk, amantu bikitabikal-lathee anzalt, wabinabiyyikal-lathee arsalt.",
    repetitions: 1,
    source: "Before you sleep perform wudu as you would for prayer, then lie on your right side and say... Al-Bukhari, cf. Al-Asqalani, Fathul-Bari 11/113, Muslim 4/2081"
  }
]
