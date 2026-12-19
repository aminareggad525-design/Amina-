export interface MiqatPlace {
  id: string;
  name: string;
  modernName: string;
  direction: string;
  distanceKm: number;
  forTravelersFrom: string;
  notes: string;
}

export const MIQATS: MiqatPlace[] = [
  {
    id: 'dhul-hulaifah',
    name: 'ذو الحليفة',
    modernName: 'آبار علي',
    direction: 'الشمال (جهة المدينة المنورة)',
    distanceKm: 410,
    forTravelersFrom: 'أهل المدينة المنورة وكل من مرّ عليها قادمًا من الشمال.',
    notes: 'أبعد المواقيت عن مكة المكرمة، وقد أحرم منه النبي ﷺ في حجة الوداع وعمرته.',
  },
  {
    id: 'al-juhfah',
    name: 'الجحفة',
    modernName: 'قرب رابغ',
    direction: 'الشمال الغربي',
    distanceKm: 183,
    forTravelersFrom: 'أهل الشام ومصر والمغرب العربي وأوروبا وأمريكا ومن مرّ بها.',
    notes: 'اندثرت معالم القرية القديمة وأصبح الناس يحرمون من رابغ أو ما يحاذيها قبلها.',
  },
  {
    id: 'qarn-al-manazil',
    name: 'قرن المنازل',
    modernName: 'السيل الكبير (وميقات وادي محرم أعلى منه)',
    direction: 'الشرق (جهة نجد والخليج)',
    distanceKm: 75,
    forTravelersFrom: 'أهل نجد ودول الخليج العربي وشرق آسيا وأستراليا ومن مرّ بها.',
    notes: 'يُحرم القادمون عبر طريق الطائف السريع من وادي محرم لمحاذاته قرن المنازل.',
  },
  {
    id: 'yalamlam',
    name: 'يَلَمْلَم',
    modernName: 'السعدية',
    direction: 'الجنوب',
    distanceKm: 92,
    forTravelersFrom: 'أهل اليمن وجنوب المملكة وبعض القادمين بحرًا وجوًا من الجنوب.',
    notes: 'وقتّها النبي ﷺ لأهل اليمن ومن أتى عليها من غير أهلها.',
  },
  {
    id: 'dhat-irq',
    name: 'ذات عِرق',
    modernName: 'الضريبة',
    direction: 'الشمال الشرقي',
    distanceKm: 94,
    forTravelersFrom: 'أهل العراق وإيران وشمال شرق العالم الإسلامي ومن مرّ عليها.',
    notes: 'وقّتها النبي ﷺ (أو ثبت توقيتها عنه وعن عمر رضي الله عنه في الصحيح).',
  },
];

export const MAKKAH_RESIDENTS_NOTE = {
  title: 'من كان داخل مكة المكرمة (الحرم)',
  description:
    'أجمع العلماء على أن من أراد العمرة وهو مقيم بمكة أو زائر لها وقد تحلل من عمرته وأراد عمرة أخرى: يخرج إلى أدنى الحل (مثل مسجد عائشة بالتنعيم، أو الجعرانة، أو الحديبية)، فيُحرم بالعمرة من الحل ثم يعود إلى مكة، بخلاف الحج الذي يُحرم له المكي من مكانه.',
};
