import { useState, useEffect } from 'react'
import { getMealsForDate, addMeal, deleteMeal, getTodayCalories } from '../../utils/storage'

// قاعدة بيانات أطعمة بسيطة
const COMMON_FOODS = [
    { name: 'رز أبيض', calories: 130, portion: 'نصف كوب' },
    { name: 'خبز عربي', calories: 165, portion: 'رغيف' },
    { name: 'دجاج مشوي', calories: 165, portion: '100 جرام' },
    { name: 'لحم بقري', calories: 250, portion: '100 جرام' },
    { name: 'سمك مشوي', calories: 120, portion: '100 جرام' },
    { name: 'بيض مسلوق', calories: 78, portion: 'بيضة' },
    { name: 'حليب قليل الدسم', calories: 102, portion: 'كوب' },
    { name: 'زبادي', calories: 100, portion: 'علبة' },
    { name: 'تفاحة', calories: 95, portion: 'حبة متوسطة' },
    { name: 'موزة', calories: 105, portion: 'حبة متوسطة' },
    { name: 'برتقالة', calories: 62, portion: 'حبة متوسطة' },
    { name: 'تمر', calories: 20, portion: 'حبة' },
    { name: 'سلطة خضراء', calories: 25, portion: 'كوب' },
    { name: 'فول مدمس', calories: 180, portion: 'كوب' },
    { name: 'حمص', calories: 210, portion: 'كوب' },
    { name: 'قهوة سادة', calories: 2, portion: 'كوب' },
    { name: 'شاي بدون سكر', calories: 0, portion: 'كوب' },
    { name: 'عصير برتقال', calories: 110, portion: 'كوب' }
]

function MealTracker({ targetCalories, macros, onMealAdded }) {
    const [meals, setMeals] = useState([])
    const [showAddForm, setShowAddForm] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [customMeal, setCustomMeal] = useState({ name: '', calories: '', portion: '' })

    useEffect(() => {
        loadMeals()
    }, [])

    const loadMeals = () => {
        setMeals(getMealsForDate())
    }

    const handleAddFood = (food) => {
        addMeal({
            name: food.name,
            calories: food.calories,
            portion: food.portion,
            type: 'food'
        })
        loadMeals()
        onMealAdded?.()
        setShowAddForm(false)
        setSearchTerm('')
    }

    const handleAddCustomMeal = () => {
        if (customMeal.name && customMeal.calories) {
            addMeal({
                name: customMeal.name,
                calories: parseInt(customMeal.calories),
                portion: customMeal.portion || 'حصة',
                type: 'custom'
            })
            loadMeals()
            onMealAdded?.()
            setCustomMeal({ name: '', calories: '', portion: '' })
            setShowAddForm(false)
        }
    }

    const handleDeleteMeal = (mealId) => {
        deleteMeal(mealId)
        loadMeals()
        onMealAdded?.()
    }

    const todayTotal = meals.reduce((sum, m) => sum + m.calories, 0)
    const remaining = targetCalories - todayTotal
    const progress = Math.min((todayTotal / targetCalories) * 100, 100)

    const filteredFoods = COMMON_FOODS.filter(f =>
        f.name.includes(searchTerm)
    )

    return (
        <div className="animate-fade-in">
            {/* Summary Card */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div className="card-header">
                    <h3 className="card-title">
                        <span className="card-icon accent">🍽️</span>
                        ملخص اليوم
                    </h3>
                </div>
                <div className="progress-container">
                    <div className="progress-header">
                        <span className="progress-label">السعرات المستهلكة</span>
                        <span className="progress-value">{todayTotal} / {targetCalories}</span>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${progress}%`,
                                background: progress > 100
                                    ? 'var(--error)'
                                    : 'linear-gradient(90deg, var(--primary-400), var(--primary-600))'
                            }}
                        />
                    </div>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem',
                    marginTop: '1rem'
                }}>
                    <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-600)' }}>
                            {macros?.protein || 0}g
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>بروتين</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-600)' }}>
                            {macros?.carbs || 0}g
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>كربوهيدرات</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--secondary-600)' }}>
                            {macros?.fat || 0}g
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>دهون</div>
                    </div>
                </div>
            </div>

            {/* Add Meal Button */}
            {!showAddForm && (
                <button
                    className="btn btn-primary btn-lg btn-block"
                    onClick={() => setShowAddForm(true)}
                    style={{ marginBottom: '1.5rem' }}
                >
                    ➕ إضافة وجبة
                </button>
            )}

            {/* Add Meal Form */}
            {showAddForm && (
                <div className="card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
                    <div className="card-header">
                        <h3 className="card-title">إضافة وجبة</h3>
                        <button
                            className="btn btn-outline"
                            onClick={() => setShowAddForm(false)}
                            style={{ padding: '0.5rem' }}
                        >
                            ✕
                        </button>
                    </div>

                    {/* Search foods */}
                    <div className="form-group">
                        <label className="form-label">ابحث عن طعام</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="اكتب اسم الطعام..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {searchTerm && (
                        <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem' }}>
                            {filteredFoods.map((food, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => handleAddFood(food)}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        padding: '0.75rem',
                                        background: 'var(--gray-50)',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: '0.5rem',
                                        cursor: 'pointer',
                                        transition: 'background 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.background = 'var(--primary-50)'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
                                >
                                    <div>
                                        <div style={{ fontWeight: '600' }}>{food.name}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{food.portion}</div>
                                    </div>
                                    <div style={{ fontWeight: '700', color: 'var(--primary-600)' }}>
                                        {food.calories} سعرة
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Custom meal form */}
                    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-200)' }}>
                        <h4 style={{ marginBottom: '1rem' }}>أو أضف وجبة مخصصة</h4>
                        <div className="grid-2">
                            <div className="form-group">
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="اسم الوجبة"
                                    value={customMeal.name}
                                    onChange={(e) => setCustomMeal({ ...customMeal, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="number"
                                    className="form-input"
                                    placeholder="السعرات"
                                    value={customMeal.calories}
                                    onChange={(e) => setCustomMeal({ ...customMeal, calories: e.target.value })}
                                />
                            </div>
                        </div>
                        <button
                            className="btn btn-secondary btn-block"
                            onClick={handleAddCustomMeal}
                        >
                            إضافة
                        </button>
                    </div>
                </div>
            )}

            {/* Today's Meals List */}
            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">
                        <span className="card-icon primary">📋</span>
                        وجبات اليوم
                    </h3>
                </div>
                {meals.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
                        <p>لم تسجل أي وجبات اليوم</p>
                    </div>
                ) : (
                    <ul style={{ listStyle: 'none' }}>
                        {meals.map(meal => (
                            <li
                                key={meal.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.75rem',
                                    background: 'var(--gray-50)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: '0.5rem'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: '600' }}>{meal.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                        {meal.portion}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontWeight: '700', color: 'var(--primary-600)' }}>
                                        {meal.calories} سعرة
                                    </span>
                                    <button
                                        onClick={() => handleDeleteMeal(meal.id)}
                                        style={{
                                            background: 'var(--error)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: 'var(--radius-sm)',
                                            padding: '0.25rem 0.5rem',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}

export default MealTracker
