/**
 * الحسابات الصحية الأساسية
 * Health Calculations Utility
 */

/**
 * حساب مؤشر كتلة الجسم BMI
 * @param {number} weight - الوزن بالكيلوغرام
 * @param {number} height - الطول بالسنتيمتر
 * @returns {number} قيمة BMI
 */
export function calculateBMI(weight, height) {
    if (weight <= 0 || height <= 0) return 0;
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
}

/**
 * تصنيف BMI
 * @param {number} bmi - قيمة BMI
 * @returns {object} التصنيف والوصف
 */
export function classifyBMI(bmi) {
    if (bmi < 18.5) {
        return {
            category: 'نقص في الوزن',
            categoryEn: 'underweight',
            color: 'info',
            advice: 'يُنصح بزيادة السعرات الحرارية بشكل صحي'
        };
    } else if (bmi < 25) {
        return {
            category: 'وزن طبيعي',
            categoryEn: 'normal',
            color: 'success',
            advice: 'ممتاز! حافظ على نمط حياتك الصحي'
        };
    } else if (bmi < 30) {
        return {
            category: 'زيادة في الوزن',
            categoryEn: 'overweight',
            color: 'warning',
            advice: 'يُنصح بتقليل السعرات وزيادة النشاط البدني'
        };
    } else if (bmi < 35) {
        return {
            category: 'سمنة درجة أولى',
            categoryEn: 'obese1',
            color: 'error',
            advice: 'يُنصح باستشارة طبيب واتباع نظام غذائي'
        };
    } else if (bmi < 40) {
        return {
            category: 'سمنة درجة ثانية',
            categoryEn: 'obese2',
            color: 'error',
            advice: 'يُنصح بمتابعة طبية متخصصة'
        };
    } else {
        return {
            category: 'سمنة مفرطة',
            categoryEn: 'obese3',
            color: 'error',
            advice: 'يُنصح بمتابعة طبية عاجلة'
        };
    }
}

/**
 * حساب معدل الأيض الأساسي BMR (Mifflin-St Jeor)
 * @param {number} weight - الوزن بالكيلوغرام
 * @param {number} height - الطول بالسنتيمتر
 * @param {number} age - العمر بالسنوات
 * @param {'male'|'female'} gender - الجنس
 * @returns {number} قيمة BMR بالسعرات
 */
export function calculateBMR(weight, height, age, gender) {
    if (weight <= 0 || height <= 0 || age <= 0) return 0;

    // Mifflin-St Jeor Equation
    const baseBMR = (10 * weight) + (6.25 * height) - (5 * age);

    if (gender === 'male') {
        return baseBMR + 5;
    } else {
        return baseBMR - 161;
    }
}

/**
 * معاملات النشاط البدني
 */
export const ACTIVITY_FACTORS = {
    sedentary: {
        value: 1.2,
        label: 'خامل',
        description: 'لا يمارس رياضة / عمل مكتبي'
    },
    light: {
        value: 1.375,
        label: 'نشاط خفيف',
        description: 'تمارين خفيفة 1-3 أيام/أسبوع'
    },
    moderate: {
        value: 1.55,
        label: 'نشاط معتدل',
        description: 'تمارين متوسطة 3-5 أيام/أسبوع'
    },
    active: {
        value: 1.725,
        label: 'نشاط عالي',
        description: 'تمارين شديدة 6-7 أيام/أسبوع'
    },
    veryActive: {
        value: 1.9,
        label: 'نشاط مكثف',
        description: 'رياضي محترف / عمل بدني شاق'
    }
};

/**
 * حساب إجمالي الطاقة اليومية TDEE
 * @param {number} bmr - معدل الأيض الأساسي
 * @param {string} activityLevel - مستوى النشاط
 * @returns {number} قيمة TDEE بالسعرات
 */
export function calculateTDEE(bmr, activityLevel) {
    const factor = ACTIVITY_FACTORS[activityLevel]?.value || 1.2;
    return bmr * factor;
}

/**
 * أهداف السعرات الحرارية
 */
export const CALORIE_GOALS = {
    lose: {
        label: 'خسارة الوزن',
        description: 'نقص 500 سعرة يومياً = ~0.5 كجم/أسبوع',
        modifier: -500
    },
    maintain: {
        label: 'تثبيت الوزن',
        description: 'الحفاظ على الوزن الحالي',
        modifier: 0
    },
    gain: {
        label: 'زيادة الوزن',
        description: 'زيادة 500 سعرة يومياً = ~0.5 كجم/أسبوع',
        modifier: 500
    }
};

/**
 * حساب السعرات المستهدفة حسب الهدف
 * @param {number} tdee - إجمالي الطاقة اليومية
 * @param {'lose'|'maintain'|'gain'} goal - الهدف
 * @returns {number} السعرات المستهدفة
 */
export function calculateTargetCalories(tdee, goal) {
    const modifier = CALORIE_GOALS[goal]?.modifier || 0;
    const target = tdee + modifier;
    // لا تقل عن 1200 سعرة للأمان الصحي
    return Math.max(1200, Math.round(target));
}

/**
 * حساب الوزن المثالي
 * @param {number} height - الطول بالسنتيمتر
 * @param {'male'|'female'} gender - الجنس
 * @returns {object} نطاق الوزن المثالي
 */
export function calculateIdealWeight(height, gender) {
    const heightInM = height / 100;

    // Healthy BMI range: 18.5 - 24.9
    const minWeight = 18.5 * (heightInM * heightInM);
    const maxWeight = 24.9 * (heightInM * heightInM);

    // Devine formula for single ideal weight
    let ideal;
    if (gender === 'male') {
        ideal = 50 + 2.3 * ((height / 2.54) - 60);
    } else {
        ideal = 45.5 + 2.3 * ((height / 2.54) - 60);
    }

    return {
        min: Math.round(minWeight * 10) / 10,
        max: Math.round(maxWeight * 10) / 10,
        ideal: Math.round(ideal * 10) / 10
    };
}

/**
 * حساب الوقت المتوقع للوصول للهدف
 * @param {number} currentWeight - الوزن الحالي
 * @param {number} targetWeight - الوزن المستهدف
 * @param {number} weeklyChange - التغير الأسبوعي (0.5 كجم افتراضي)
 * @returns {number} عدد الأسابيع
 */
export function estimateTimeToGoal(currentWeight, targetWeight, weeklyChange = 0.5) {
    const difference = Math.abs(currentWeight - targetWeight);
    return Math.ceil(difference / weeklyChange);
}

/**
 * حساب نسبة الماء الموصى بها يومياً
 * @param {number} weight - الوزن بالكيلوغرام
 * @returns {number} كمية الماء باللتر
 */
export function calculateWaterIntake(weight) {
    // 30-35 مل لكل كيلوغرام
    return Math.round((weight * 33) / 1000 * 10) / 10;
}

/**
 * حساب توزيع الماكروز الموصى به
 * @param {number} targetCalories - السعرات المستهدفة
 * @param {'balanced'|'lowCarb'|'highProtein'} plan - نوع الخطة
 * @returns {object} توزيع الماكروز بالجرام
 */
export function calculateMacros(targetCalories, plan = 'balanced') {
    const plans = {
        balanced: { protein: 0.25, carbs: 0.50, fat: 0.25 },
        lowCarb: { protein: 0.30, carbs: 0.25, fat: 0.45 },
        highProtein: { protein: 0.40, carbs: 0.35, fat: 0.25 }
    };

    const { protein, carbs, fat } = plans[plan] || plans.balanced;

    return {
        protein: Math.round((targetCalories * protein) / 4), // 4 cal per gram
        carbs: Math.round((targetCalories * carbs) / 4),      // 4 cal per gram
        fat: Math.round((targetCalories * fat) / 9)           // 9 cal per gram
    };
}

/**
 * حساب جميع المؤشرات الصحية
 * @param {object} userData - بيانات المستخدم
 * @returns {object} جميع المؤشرات
 */
export function calculateAllMetrics(userData) {
    const { weight, height, age, gender, activityLevel, goal } = userData;

    const bmi = calculateBMI(weight, height);
    const bmiClass = classifyBMI(bmi);
    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activityLevel);
    const targetCalories = calculateTargetCalories(tdee, goal);
    const idealWeight = calculateIdealWeight(height, gender);
    const waterIntake = calculateWaterIntake(weight);
    const macros = calculateMacros(targetCalories);
    const weeksToGoal = estimateTimeToGoal(weight, idealWeight.ideal);

    return {
        bmi: Math.round(bmi * 10) / 10,
        bmiClass,
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetCalories,
        idealWeight,
        waterIntake,
        macros,
        weeksToGoal
    };
}
