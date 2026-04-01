import { useState, useEffect } from 'react'
import { getDailyActions, getNudge, BADGES } from '../../utils/recommendations'
import {
    getTodayCalories,
    getMealsForDate,
    addMeal,
    deleteMeal,
    getMeasurements,
    addMeasurement,
    isActionCompleted,
    updateActionStatus,
    getEarnedBadges,
    addBadge,
    exportToCSV,
    clearAllData
} from '../../utils/storage'
import MealTracker from './MealTracker'
import WeightTracker from './WeightTracker'
import BodyViewer from '../body3d/BodyViewer'

function Dashboard({ user, metrics, onUpdateUser }) {
    const [activeTab, setActiveTab] = useState('overview')
    const [nudge, setNudge] = useState(null)
    const [dailyActions, setDailyActions] = useState([])
    const [todayCalories, setTodayCalories] = useState(0)
    const [earnedBadges, setEarnedBadges] = useState([])

    useEffect(() => {
        setNudge(getNudge())
        setDailyActions(getDailyActions())
        setTodayCalories(getTodayCalories())
        setEarnedBadges(getEarnedBadges())
    }, [])

    const handleActionToggle = (actionId) => {
        const completed = !isActionCompleted(actionId)
        updateActionStatus(actionId, completed)
        setDailyActions(prev => prev.map(a =>
            a.id === actionId ? { ...a, completed } : a
        ))
    }

    const handleMealAdded = () => {
        setTodayCalories(getTodayCalories())
    }

    const caloriesRemaining = metrics?.targetCalories - todayCalories
    const caloriesProgress = Math.min((todayCalories / metrics?.targetCalories) * 100, 100)

    const tabs = [
        { id: 'overview', label: 'نظرة عامة', icon: '📊' },
        { id: 'meals', label: 'الوجبات', icon: '🍽️' },
        { id: 'weight', label: 'الوزن', icon: '⚖️' },
        { id: 'body3d', label: 'الجسم 3D', icon: '🧍' },
        { id: 'badges', label: 'الإنجازات', icon: '🏆' },
        { id: 'settings', label: 'الإعدادات', icon: '⚙️' }
    ]

    const handleExportCSV = () => {
        const csv = exportToCSV()
        if (csv) {
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
            const link = document.createElement('a')
            const url = URL.createObjectURL(blob)
            link.setAttribute('href', url)
            link.setAttribute('download', `health_data_${new Date().toISOString().split('T')[0]}.csv`)
            link.style.visibility = 'hidden'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } else {
            alert('لا توجد بيانات لتصديرها حالياً')
        }
    }

    const [aiAdvice, setAiAdvice] = useState('')
    const [loadingAI, setLoadingAI] = useState(false)

    const handleGetAIAdvice = async () => {
        setLoadingAI(true)
        const { getHealthAIAnalysis } = await import('../../utils/ai')
        const advice = await getHealthAIAnalysis(user, metrics)
        if (advice) {
            setAiAdvice(advice)
        } else {
            setAiAdvice('عذراً، لم نتمكن من الاتصال بـ Ollama. تأكد من تشغيله محلياً.')
        }
        setLoadingAI(false)
    }

    return (
        <div className="container">
            {/* Nudge Card */}
            {nudge && (
                <div className="nudge-card animate-fade-in">
                    <div className="nudge-icon">{nudge.icon}</div>
                    <p className="nudge-text">{nudge.text}</p>
                </div>
            )}

            {/* AI Advice Card - Displayed when generated */}
            {aiAdvice && (
                <div className="card animate-bounce-in" style={{
                    borderRight: '4px solid var(--primary-500)',
                    background: 'var(--primary-50)',
                    marginBottom: '1.5rem'
                }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ fontSize: '2rem' }}>🤖</div>
                        <div>
                            <h4 style={{ color: 'var(--primary-700)', marginBottom: '0.25rem' }}>نصيحة الذكاء الاصطناعي</h4>
                            <p style={{ margin: 0, fontWeight: '500' }}>{aiAdvice}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Tab Navigation */}
            <div style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '2rem',
                overflowX: 'auto',
                paddingBottom: '0.5rem'
            }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setActiveTab(tab.id)}
                        style={{ whiteSpace: 'nowrap' }}
                    >
                        <span>{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="animate-fade-in">
                    {/* ... (existing Overview code) */}
                    <div className="kpi-grid">
                        <div className="kpi-card primary">
                            <div className="kpi-icon">🎯</div>
                            <div className="kpi-label">السعرات المتبقية</div>
                            <div className="kpi-value">
                                {caloriesRemaining > 0 ? caloriesRemaining : 0}
                                <span className="kpi-unit">سعرة</span>
                            </div>
                            <div className="progress-bar" style={{ marginTop: '1rem' }}>
                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${caloriesProgress}%`,
                                        background: caloriesProgress > 100
                                            ? 'var(--error)'
                                            : 'linear-gradient(90deg, var(--primary-400), var(--primary-600))'
                                    }}
                                />
                            </div>
                            <div style={{
                                fontSize: '0.875rem',
                                color: 'var(--text-muted)',
                                marginTop: '0.5rem'
                            }}>
                                {todayCalories} / {metrics?.targetCalories} سعرة
                            </div>
                        </div>

                        <div className="kpi-card secondary">
                            <div className="kpi-icon">📏</div>
                            <div className="kpi-label">مؤشر كتلة الجسم BMI</div>
                            <div className="kpi-value">{metrics?.bmi}</div>
                            <span className={`badge badge-${metrics?.bmiClass?.color}`}>
                                {metrics?.bmiClass?.category}
                            </span>
                        </div>

                        <div className="kpi-card accent">
                            <div className="kpi-icon">🔥</div>
                            <div className="kpi-label">معدل الحرق اليومي</div>
                            <div className="kpi-value">
                                {metrics?.tdee}
                                <span className="kpi-unit">سعرة</span>
                            </div>
                        </div>

                        <div className="kpi-card info">
                            <div className="kpi-icon">💧</div>
                            <div className="kpi-label">الماء الموصى به</div>
                            <div className="kpi-value">
                                {metrics?.waterIntake}
                                <span className="kpi-unit">لتر</span>
                            </div>
                        </div>
                    </div>

                    {/* AI Button */}
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <button
                            className="btn btn-secondary"
                            onClick={handleGetAIAdvice}
                            disabled={loadingAI}
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.1rem',
                                borderRadius: 'var(--radius-2xl)',
                                boxShadow: 'var(--shadow-lg)'
                            }}
                        >
                            {loadingAI ? 'جاري استشارة الذكاء الاصطناعي...' : '✨ احصل على تحليل ذكي لحالتك'}
                        </button>
                    </div>

                    {/* Daily Micro-Actions */}
                    <div className="card" style={{ marginTop: '2rem' }}>
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon primary">✅</span>
                                إجراءات اليوم
                            </h3>
                            <span className="badge badge-primary">
                                {dailyActions.filter(a => isActionCompleted(a.id)).length}/{dailyActions.length}
                            </span>
                        </div>
                        <ul className="micro-actions">
                            {dailyActions.map(action => (
                                <li
                                    key={action.id}
                                    className={`micro-action ${isActionCompleted(action.id) ? 'completed' : ''}`}
                                    onClick={() => handleActionToggle(action.id)}
                                >
                                    <div className="micro-action-checkbox">
                                        {isActionCompleted(action.id) && '✓'}
                                    </div>
                                    <span style={{ fontSize: '1.25rem' }}>{action.icon}</span>
                                    <span className="micro-action-text">{action.text}</span>
                                    <span className="micro-action-points">+{action.points}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Stats */}
                    <div className="card" style={{ marginTop: '2rem' }}>
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon secondary">📈</span>
                                ملخص الهدف
                            </h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{user.weight} كجم</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>الوزن الحالي</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{metrics?.idealWeight?.ideal} كجم</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>الوزن المثالي</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{metrics?.weeksToGoal} أسبوع</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>للوصول للهدف</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Meals Tab */}
            {activeTab === 'meals' && (
                <MealTracker
                    targetCalories={metrics?.targetCalories}
                    macros={metrics?.macros}
                    onMealAdded={handleMealAdded}
                />
            )}

            {/* Weight Tab */}
            {activeTab === 'weight' && (
                <WeightTracker
                    user={user}
                    onUpdateUser={onUpdateUser}
                />
            )}

            {/* Body 3D Tab */}
            {activeTab === 'body3d' && (
                <BodyViewer
                    user={user}
                    metrics={metrics}
                />
            )}

            {/* Badges Tab */}
            {activeTab === 'badges' && (
                <div className="animate-fade-in">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon accent">🏆</span>
                                شارات الإنجازات
                            </h3>
                        </div>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                            gap: '1rem'
                        }}>
                            {BADGES.map(badge => {
                                const earned = earnedBadges.find(b => b.id === badge.id)
                                return (
                                    <div
                                        key={badge.id}
                                        className={`achievement-badge ${!earned ? 'locked' : ''}`}
                                    >
                                        <div className="achievement-icon">{badge.icon}</div>
                                        <div className="achievement-name">{badge.name}</div>
                                        <div className="achievement-desc">{badge.desc}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
                <div className="animate-fade-in">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon secondary">⚙️</span>
                                الإعدادات وإدارة البيانات
                            </h3>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h4 style={{ marginBottom: '1rem' }}>تصدير البيانات</h4>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                يمكنك تحميل سجل وزنك وقياساتك بصيغة CSV لفتحها في Excel أو برامج أخرى.
                            </p>
                            <button className="btn btn-primary" onClick={handleExportCSV}>
                                📥 تصدير سجل الوزن (CSV)
                            </button>
                        </div>

                        <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: '2rem' }}>
                            <h4 style={{ marginBottom: '1rem' }}>الذكاء الاصطناعي (Ollama)</h4>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                يتطلب هذا التطبيق تشغيل Ollama محلياً على جهازك للحصول على تحليلات ذكية.
                            </p>
                            <div style={{
                                background: 'var(--gray-50)',
                                padding: '1rem',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--gray-200)'
                            }}>
                                <code style={{ color: 'var(--primary-700)' }}>ollama run llama3</code>
                                <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                                    تأكد من تشغيل الخادم على المنفذ 11434.
                                </p>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: '2rem', marginTop: '2rem' }}>
                            <h4 style={{ color: 'var(--error)', marginBottom: '1rem' }}>منطقة الخطر</h4>
                            <button
                                className="btn btn-outline"
                                style={{ borderColor: 'var(--error)', color: 'var(--error)' }}
                                onClick={() => {
                                    if (confirm('هل أنت متأكد من مسح جميع بياناتك؟ لا يمكن التراجع عن هذا الإجراء.')) {
                                        clearAllData()
                                        window.location.reload()
                                    }
                                }}
                            >
                                🗑️ مسح جميع البيانات
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard
