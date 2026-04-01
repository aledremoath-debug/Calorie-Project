import { useState, useEffect } from 'react'
import { getMeasurements, addMeasurement } from '../../utils/storage'
import { calculateBMI, classifyBMI } from '../../utils/calculations'

function WeightTracker({ user, onUpdateUser }) {
    const [measurements, setMeasurements] = useState([])
    const [newWeight, setNewWeight] = useState('')
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        setMeasurements(getMeasurements())
    }, [])

    const handleAddWeight = () => {
        if (newWeight) {
            const weight = parseFloat(newWeight)
            const bmi = calculateBMI(weight, user.height)

            addMeasurement({ weight, bmi })
            onUpdateUser({ weight })
            setMeasurements(getMeasurements())
            setNewWeight('')
            setShowForm(false)
        }
    }

    const getChange = () => {
        if (measurements.length < 2) return null
        const latest = measurements[measurements.length - 1].weight
        const previous = measurements[measurements.length - 2].weight
        return (latest - previous).toFixed(1)
    }

    const change = getChange()

    return (
        <div className="animate-fade-in">
            {/* Current Weight Card */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div className="card-header">
                    <h3 className="card-title">
                        <span className="card-icon primary">⚖️</span>
                        الوزن الحالي
                    </h3>
                </div>
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                    <div style={{ fontSize: '3rem', fontWeight: '800' }}>
                        {user.weight} <span style={{ fontSize: '1.5rem' }}>كجم</span>
                    </div>
                    {change && (
                        <div className={`kpi-change ${parseFloat(change) < 0 ? 'positive' : parseFloat(change) > 0 ? 'negative' : ''}`}>
                            {parseFloat(change) > 0 ? '↑' : parseFloat(change) < 0 ? '↓' : '–'}
                            {Math.abs(parseFloat(change))} كجم منذ آخر قياس
                        </div>
                    )}
                </div>
            </div>

            {/* Add Weight Button */}
            {!showForm && (
                <button
                    className="btn btn-primary btn-lg btn-block"
                    onClick={() => setShowForm(true)}
                    style={{ marginBottom: '1.5rem' }}
                >
                    ➕ تسجيل وزن جديد
                </button>
            )}

            {/* Add Weight Form */}
            {showForm && (
                <div className="card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
                    <div className="form-group">
                        <label className="form-label">الوزن الجديد (كجم)</label>
                        <input
                            type="number"
                            className="form-input"
                            placeholder="مثال: 70.5"
                            step="0.1"
                            min="30"
                            max="300"
                            value={newWeight}
                            onChange={(e) => setNewWeight(e.target.value)}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button
                            className="btn btn-outline"
                            onClick={() => setShowForm(false)}
                            style={{ flex: 1 }}
                        >
                            إلغاء
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleAddWeight}
                            style={{ flex: 1 }}
                        >
                            حفظ
                        </button>
                    </div>
                </div>
            )}

            {/* Weight History */}
            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">
                        <span className="card-icon secondary">📊</span>
                        سجل الوزن
                    </h3>
                </div>

                {measurements.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📈</div>
                        <p>لم تسجل أي قياسات بعد</p>
                    </div>
                ) : (
                    <>
                        {/* Simple Chart Visualization */}
                        <div style={{
                            height: '150px',
                            display: 'flex',
                            alignItems: 'flex-end',
                            gap: '4px',
                            padding: '1rem',
                            background: 'var(--gray-50)',
                            borderRadius: 'var(--radius-lg)',
                            marginBottom: '1rem'
                        }}>
                            {measurements.slice(-10).map((m, idx) => {
                                const minW = Math.min(...measurements.slice(-10).map(x => x.weight))
                                const maxW = Math.max(...measurements.slice(-10).map(x => x.weight))
                                const range = maxW - minW || 1
                                const height = ((m.weight - minW) / range) * 100 + 20

                                return (
                                    <div
                                        key={idx}
                                        style={{
                                            flex: 1,
                                            height: `${height}%`,
                                            background: 'linear-gradient(180deg, var(--primary-400), var(--primary-600))',
                                            borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
                                            position: 'relative'
                                        }}
                                        title={`${m.weight} كجم`}
                                    >
                                        <span style={{
                                            position: 'absolute',
                                            top: '-20px',
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            fontSize: '0.7rem',
                                            fontWeight: '700'
                                        }}>
                                            {m.weight}
                                        </span>
                                    </div>
                                )
                            })}
                        </div>

                        {/* History List */}
                        <ul style={{ listStyle: 'none', maxHeight: '200px', overflowY: 'auto' }}>
                            {[...measurements].reverse().slice(0, 10).map((m, idx) => {
                                const bmiClass = classifyBMI(m.bmi)
                                return (
                                    <li
                                        key={idx}
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '0.75rem',
                                            borderBottom: '1px solid var(--gray-200)'
                                        }}
                                    >
                                        <div>
                                            <div style={{ fontWeight: '600' }}>
                                                {new Date(m.date).toLocaleDateString('ar-SA')}
                                            </div>
                                            <span className={`badge badge-${bmiClass.color}`}>
                                                BMI: {m.bmi?.toFixed(1)}
                                            </span>
                                        </div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                                            {m.weight} كجم
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </>
                )}
            </div>
        </div>
    )
}

export default WeightTracker
