/**
 * إدارة التخزين المحلي
 */

const STORAGE_KEYS = {
    USER: 'smarthealth_user',
    MEASUREMENTS: 'smarthealth_measurements',
    MEALS: 'smarthealth_meals',
    ACTIONS: 'smarthealth_actions',
    BADGES: 'smarthealth_badges',
    SETTINGS: 'smarthealth_settings'
};

// Core Functions
export function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving:', error);
        return false;
    }
}

export function loadData(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        return defaultValue;
    }
}

export function removeData(key) {
    localStorage.removeItem(key);
}

// User Management
export function saveUser(user) {
    return saveData(STORAGE_KEYS.USER, {
        ...user,
        createdAt: user.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
    });
}

export function getUser() {
    return loadData(STORAGE_KEYS.USER);
}

export function isLoggedIn() {
    const user = getUser();
    return user !== null && user.name;
}

export function logout() {
    removeData(STORAGE_KEYS.USER);
}

// Measurements
export function addMeasurement(measurement) {
    const measurements = loadData(STORAGE_KEYS.MEASUREMENTS, []);
    measurements.push({
        ...measurement,
        id: Date.now(),
        date: measurement.date || new Date().toISOString()
    });
    return saveData(STORAGE_KEYS.MEASUREMENTS, measurements);
}

export function getMeasurements() {
    return loadData(STORAGE_KEYS.MEASUREMENTS, []);
}

export function getLatestMeasurement() {
    const measurements = getMeasurements();
    return measurements.length > 0 ? measurements[measurements.length - 1] : null;
}

// Meals
export function addMeal(meal) {
    const meals = loadData(STORAGE_KEYS.MEALS, []);
    meals.push({
        ...meal,
        id: Date.now(),
        date: meal.date || new Date().toISOString()
    });
    return saveData(STORAGE_KEYS.MEALS, meals);
}

export function getMealsForDate(date = null) {
    const targetDate = date || new Date().toISOString().split('T')[0];
    const meals = loadData(STORAGE_KEYS.MEALS, []);
    return meals.filter(m => m.date.split('T')[0] === targetDate);
}

export function getTodayCalories(date = null) {
    const meals = getMealsForDate(date);
    return meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
}

export function deleteMeal(mealId) {
    const meals = loadData(STORAGE_KEYS.MEALS, []);
    return saveData(STORAGE_KEYS.MEALS, meals.filter(m => m.id !== mealId));
}

// Micro Actions
export function getTodayActions() {
    const today = new Date().toISOString().split('T')[0];
    const actions = loadData(STORAGE_KEYS.ACTIONS, {});
    return actions[today] || [];
}

export function updateActionStatus(actionId, completed) {
    const today = new Date().toISOString().split('T')[0];
    const allActions = loadData(STORAGE_KEYS.ACTIONS, {});
    if (!allActions[today]) allActions[today] = [];

    const idx = allActions[today].findIndex(a => a.id === actionId);
    if (idx >= 0) {
        allActions[today][idx].completed = completed;
    } else {
        allActions[today].push({ id: actionId, completed });
    }
    return saveData(STORAGE_KEYS.ACTIONS, allActions);
}

export function isActionCompleted(actionId) {
    const actions = getTodayActions();
    return actions.find(a => a.id === actionId)?.completed || false;
}

// Badges
export function getEarnedBadges() {
    return loadData(STORAGE_KEYS.BADGES, []);
}

export function addBadge(badge) {
    const badges = getEarnedBadges();
    if (!badges.find(b => b.id === badge.id)) {
        badges.push({ ...badge, earnedAt: new Date().toISOString() });
        return saveData(STORAGE_KEYS.BADGES, badges);
    }
    return false;
}

export function hasBadge(badgeId) {
    return getEarnedBadges().some(b => b.id === badgeId);
}

// Settings
export function getSettings() {
    return loadData(STORAGE_KEYS.SETTINGS, {
        notifications: true,
        dailyReminders: 3,
        theme: 'light'
    });
}

export function updateSettings(settings) {
    return saveData(STORAGE_KEYS.SETTINGS, { ...getSettings(), ...settings });
}

// Export
export function exportAllData() {
    return {
        user: getUser(),
        measurements: getMeasurements(),
        meals: loadData(STORAGE_KEYS.MEALS, []),
        badges: getEarnedBadges(),
        exportedAt: new Date().toISOString()
    };
}

export function exportToCSV() {
    const measurements = getMeasurements();
    if (measurements.length === 0) return null;

    const headers = ['Date', 'Weight (kg)', 'BMI'];
    const rows = measurements.map(m => [
        new Date(m.date).toLocaleDateString('ar-SA'),
        m.weight,
        m.bmi?.toFixed(2)
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(e => e.join(','))
    ].join('\n');

    return csvContent;
}

export function clearAllData() {
    Object.values(STORAGE_KEYS).forEach(removeData);
}
