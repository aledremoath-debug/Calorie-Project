/**
 * محرك التوصيات الذكي
 */

// Micro-Actions اليومية
export const MICRO_ACTIONS = [
    {
        id: 'water_morning',
        text: 'اشرب كوب ماء عند الاستيقاظ',
        points: 10,
        category: 'hydration',
        icon: '💧'
    },
    {
        id: 'walk_10min',
        text: 'امشِ 10 دقائق',
        points: 15,
        category: 'activity',
        icon: '🚶'
    },
    {
        id: 'healthy_breakfast',
        text: 'تناول فطور صحي',
        points: 20,
        category: 'nutrition',
        icon: '🥗'
    },
    {
        id: 'stretch_5min',
        text: 'قم بتمارين إطالة 5 دقائق',
        points: 10,
        category: 'activity',
        icon: '🧘'
    },
    {
        id: 'avoid_sugar',
        text: 'تجنب السكريات المضافة اليوم',
        points: 25,
        category: 'nutrition',
        icon: '🚫'
    },
    {
        id: 'water_8cups',
        text: 'اشرب 8 أكواب ماء',
        points: 20,
        category: 'hydration',
        icon: '💧'
    },
    {
        id: 'sleep_early',
        text: 'نم قبل الساعة 11 مساءً',
        points: 15,
        category: 'sleep',
        icon: '😴'
    },
    {
        id: 'fruit_snack',
        text: 'استبدل وجبة خفيفة بفاكهة',
        points: 15,
        category: 'nutrition',
        icon: '🍎'
    },
    {
        id: 'stairs',
        text: 'استخدم السلالم بدل المصعد',
        points: 10,
        category: 'activity',
        icon: '🏃'
    },
    {
        id: 'log_meals',
        text: 'سجّل جميع وجباتك اليوم',
        points: 15,
        category: 'tracking',
        icon: '📝'
    }
];

// رسائل التحفيز
export const NUDGES = {
    morning: [
        { text: 'صباح الخير! يوم جديد لتحقيق أهدافك 💪', icon: '☀️' },
        { text: 'ابدأ يومك بكوب ماء ونية إيجابية 🌟', icon: '💧' },
        { text: 'كل خطوة صغيرة تقربك من هدفك الكبير 🎯', icon: '👣' }
    ],
    afternoon: [
        { text: 'نصف اليوم مر، كيف حالك؟ 😊', icon: '🌤️' },
        { text: 'لا تنسَ شرب الماء والتحرك قليلاً 🚶', icon: '💧' },
        { text: 'أنت تقوم بعمل رائع، استمر! ⭐', icon: '💪' }
    ],
    evening: [
        { text: 'وقت الراحة! تأمل في إنجازاتك اليوم 🌙', icon: '😌' },
        { text: 'النوم الجيد يساعد في حرق الدهون 💤', icon: '😴' },
        { text: 'غداً فرصة جديدة للتقدم 🌟', icon: '✨' }
    ],
    encouragement: [
        { text: 'التقدم البطيء أفضل من عدم التقدم 🐢', icon: '💚' },
        { text: 'صحتك استثمار، ليست تكلفة 💎', icon: '🏋️' },
        { text: 'أنت أقوى مما تظن! 💪', icon: '🦁' },
        { text: 'كل يوم هو فرصة جديدة للبدء 🌅', icon: '🌈' }
    ],
    anxiety: [
        { text: 'خذ نفساً عميقاً... الأمور ستكون على ما يرام 🍃', icon: '🧘' },
        { text: 'لا تكن قاسياً على نفسك، أنت تبذل قصارى جهدك 💚', icon: '🤗' },
        { text: 'التغيير يحتاج وقتاً، كن صبوراً مع نفسك 🌱', icon: '⏳' }
    ]
};

// الشارات
export const BADGES = [
    { id: 'first_login', name: 'البداية', desc: 'سجّلت في التطبيق', icon: '🎉' },
    { id: 'first_weight', name: 'أول قياس', desc: 'سجّلت وزنك لأول مرة', icon: '⚖️' },
    { id: 'week_streak', name: 'أسبوع متواصل', desc: '7 أيام متتالية من التتبع', icon: '🔥' },
    { id: 'action_master', name: 'منجز اليوم', desc: 'أكملت جميع الإجراءات اليومية', icon: '⭐' },
    { id: 'weight_loss_1kg', name: 'كيلو أول', desc: 'خسرت أول كيلوغرام', icon: '🏆' },
    { id: 'hydration_hero', name: 'بطل الماء', desc: 'شربت 8 أكواب 7 أيام متتالية', icon: '💧' },
    { id: 'goal_reached', name: 'الهدف', desc: 'وصلت للوزن المستهدف', icon: '🎯' }
];

/**
 * الحصول على إجراءات اليوم بناءً على السلوك
 */
export function getDailyActions(userState = {}) {
    const { bmiCategory, activityLevel, goal } = userState;
    let actions = [...MICRO_ACTIONS];

    // ترتيب عشوائي
    actions = actions.sort(() => Math.random() - 0.5);

    // إرجاع 5 إجراءات
    return actions.slice(0, 5);
}

/**
 * الحصول على رسالة تحفيزية
 */
export function getNudge() {
    const hour = new Date().getHours();
    let category;

    if (hour < 12) category = 'morning';
    else if (hour < 17) category = 'afternoon';
    else category = 'evening';

    const nudges = NUDGES[category];
    return nudges[Math.floor(Math.random() * nudges.length)];
}

/**
 * التحقق من استحقاق شارة
 */
export function checkBadgeEligibility(stats) {
    const earned = [];

    if (stats.daysActive >= 1) earned.push('first_login');
    if (stats.measurementsCount >= 1) earned.push('first_weight');
    if (stats.streak >= 7) earned.push('week_streak');
    if (stats.weightLost >= 1) earned.push('weight_loss_1kg');

    return earned;
}
