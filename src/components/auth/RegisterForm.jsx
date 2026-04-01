import { useState } from 'react'
import { ACTIVITY_FACTORS, CALORIE_GOALS } from '../../utils/calculations'

function RegisterForm({ onRegister }) {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'male',
        height: '',
        weight: '',
        activityLevel: 'moderate',
        goal: 'maintain'
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleNext = () => {
        if (step === 1 && formData.name && formData.age && formData.gender) {
            setStep(2)
        } else if (step === 2 && formData.height && formData.weight) {
            setStep(3)
        }
    }

    const handleBack = () => {
        setStep(prev => prev - 1)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onRegister({
            ...formData,
            age: parseInt(formData.age),
            height: parseFloat(formData.height),
            weight: parseFloat(formData.weight)
        })
    }

    return (
        <div className="auth-container">
            <div className="auth-card animate-fade-in">
                <div className="auth-header">
                    <div className="auth-logo">💚</div>
                    <h1 className="auth-title">التطبيق الصحي الذكي</h1>
                    <p className="auth-subtitle">ابدأ رحلتك نحو صحة أفضل</p>
                </div>

                {/* Progress Steps */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    marginBottom: '2rem'
                }}>
                    {[1, 2, 3].map(s => (
                        <div key={s} style={{
                            width: '40px',
                            height: '4px',
                            borderRadius: '2px',
                            background: s <= step ? 'var(--primary-500)' : 'var(--gray-300)',
                            transition: 'background 0.3s'
                        }} />
                    ))}
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Step 1: Personal Info */}
                    {step === 1 && (
                        <div className="animate-fade-in">
                            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                                المعلومات الشخصية
                            </h3>

                            <div className="form-group">
                                <label className="form-label">الاسم</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    placeholder="أدخل اسمك"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">العمر</label>
                                <input
                                    type="number"
                                    name="age"
                                    className="form-input"
                                    placeholder="عمرك بالسنوات"
                                    min="10"
                                    max="100"
                                    value={formData.age}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">الجنس</label>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <label style={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        background: formData.gender === 'male' ? 'var(--primary-50)' : 'var(--gray-100)',
                                        borderRadius: 'var(--radius-lg)',
                                        border: formData.gender === 'male' ? '2px solid var(--primary-500)' : '2px solid transparent',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="male"
                                            checked={formData.gender === 'male'}
                                            onChange={handleChange}
                                            style={{ display: 'none' }}
                                        />
                                        <span style={{ fontSize: '1.5rem', marginLeft: '0.5rem' }}>👨</span>
                                        ذكر
                                    </label>
                                    <label style={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '1rem',
                                        background: formData.gender === 'female' ? 'var(--primary-50)' : 'var(--gray-100)',
                                        borderRadius: 'var(--radius-lg)',
                                        border: formData.gender === 'female' ? '2px solid var(--primary-500)' : '2px solid transparent',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="female"
                                            checked={formData.gender === 'female'}
                                            onChange={handleChange}
                                            style={{ display: 'none' }}
                                        />
                                        <span style={{ fontSize: '1.5rem', marginLeft: '0.5rem' }}>👩</span>
                                        أنثى
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Body Measurements */}
                    {step === 2 && (
                        <div className="animate-fade-in">
                            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                                قياسات الجسم
                            </h3>

                            <div className="form-group">
                                <label className="form-label">الطول (سم)</label>
                                <input
                                    type="number"
                                    name="height"
                                    className="form-input"
                                    placeholder="مثال: 175"
                                    min="100"
                                    max="250"
                                    value={formData.height}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">الوزن (كجم)</label>
                                <input
                                    type="number"
                                    name="weight"
                                    className="form-input"
                                    placeholder="مثال: 70"
                                    min="30"
                                    max="300"
                                    step="0.1"
                                    value={formData.weight}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Goals */}
                    {step === 3 && (
                        <div className="animate-fade-in">
                            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                                مستوى النشاط والهدف
                            </h3>

                            <div className="form-group">
                                <label className="form-label">مستوى النشاط</label>
                                <select
                                    name="activityLevel"
                                    className="form-select"
                                    value={formData.activityLevel}
                                    onChange={handleChange}
                                >
                                    {Object.entries(ACTIVITY_FACTORS).map(([key, { label, description }]) => (
                                        <option key={key} value={key}>
                                            {label} - {description}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">هدفك</label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {Object.entries(CALORIE_GOALS).map(([key, { label, description }]) => (
                                        <label key={key} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '1rem',
                                            background: formData.goal === key ? 'var(--primary-50)' : 'var(--gray-100)',
                                            borderRadius: 'var(--radius-lg)',
                                            border: formData.goal === key ? '2px solid var(--primary-500)' : '2px solid transparent',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}>
                                            <input
                                                type="radio"
                                                name="goal"
                                                value={key}
                                                checked={formData.goal === key}
                                                onChange={handleChange}
                                                style={{ display: 'none' }}
                                            />
                                            <div>
                                                <div style={{ fontWeight: '600' }}>{label}</div>
                                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                                    {description}
                                                </div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginTop: '2rem'
                    }}>
                        {step > 1 && (
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={handleBack}
                                style={{ flex: 1 }}
                            >
                                السابق
                            </button>
                        )}
                        {step < 3 ? (
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleNext}
                                style={{ flex: 1 }}
                            >
                                التالي
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ flex: 1 }}
                            >
                                🚀 ابدأ رحلتك
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterForm
