import { useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'

// نموذج الجسم البشري المحسّن
function HumanBody({ gender, bmi, mode, onMuscleClick }) {
    const groupRef = useRef()
    const [hovered, setHovered] = useState(null)

    // حساب مقياس الجسم حسب BMI
    const bodyScale = 1 + (bmi - 22) * 0.015
    const torsoWidth = Math.min(1.2, 0.9 + (bmi - 18) * 0.02)

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.005
        }
    })

    const muscles = [
        { id: 'chest', name: 'الصدر', position: [0, 0.5, 0.35], exercise: 'تمارين الضغط والبنش برس' },
        { id: 'abs', name: 'البطن', position: [0, 0, 0.3], exercise: 'تمارين البطن والبلانك' },
        { id: 'shoulders', name: 'الأكتاف', position: [0.6, 0.7, 0], exercise: 'رفع الأثقال الجانبي' },
        { id: 'biceps', name: 'البايسبس', position: [0.85, 0.2, 0], exercise: 'تمارين الكيرل' },
        { id: 'thighs', name: 'الفخذين', position: [0.25, -0.9, 0.15], exercise: 'السكوات والرانجز' }
    ]

    const skinColor = gender === 'female' ? '#f5d0c5' : '#e8c4a0'
    const muscleColor = mode === 'muscle' ? '#c0392b' : skinColor
    const clothingColor = gender === 'female' ? '#9b59b6' : '#3498db'

    return (
        <group ref={groupRef} position={[0, -0.5, 0]} scale={1.3}>
            {/* الرأس */}
            <mesh position={[0, 1.6, 0]}>
                <sphereGeometry args={[0.22, 32, 32]} />
                <meshStandardMaterial color={skinColor} roughness={0.8} />
            </mesh>

            {/* الشعر */}
            <mesh position={[0, 1.75, 0]}>
                <sphereGeometry args={[0.23, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color={gender === 'female' ? '#4a3728' : '#2c2c2c'} />
            </mesh>

            {/* الرقبة */}
            <mesh position={[0, 1.3, 0]}>
                <cylinderGeometry args={[0.08, 0.1, 0.15, 16]} />
                <meshStandardMaterial color={skinColor} roughness={0.8} />
            </mesh>

            {/* الجذع العلوي (الصدر) */}
            <mesh position={[0, 0.85, 0]} scale={[torsoWidth, 0.6, 0.45 * bodyScale]}>
                <boxGeometry args={[0.8, 1, 1]} />
                <meshStandardMaterial color={mode === 'muscle' ? muscleColor : clothingColor} roughness={0.6} />
            </mesh>

            {/* الجذع السفلي (البطن) */}
            <mesh position={[0, 0.25, 0]} scale={[torsoWidth * 0.95, 0.5, 0.4 * bodyScale]}>
                <boxGeometry args={[0.75, 1, 1]} />
                <meshStandardMaterial color={mode === 'muscle' ? muscleColor : clothingColor} roughness={0.6} />
            </mesh>

            {/* الحوض */}
            <mesh position={[0, -0.15, 0]} scale={[torsoWidth * 0.9, 0.25, 0.35 * bodyScale]}>
                <boxGeometry args={[0.8, 1, 1]} />
                <meshStandardMaterial color={gender === 'female' ? '#8e44ad' : '#2980b9'} roughness={0.6} />
            </mesh>

            {/* الذراعين */}
            {[-1, 1].map((side, idx) => (
                <group key={idx}>
                    {/* الكتف */}
                    <mesh position={[side * 0.55, 0.95, 0]}>
                        <sphereGeometry args={[0.12, 16, 16]} />
                        <meshStandardMaterial color={mode === 'muscle' ? muscleColor : clothingColor} />
                    </mesh>
                    {/* العضد */}
                    <mesh position={[side * 0.65, 0.55, 0]} rotation={[0, 0, side * 0.15]}>
                        <cylinderGeometry args={[0.08, 0.09, 0.55, 16]} />
                        <meshStandardMaterial
                            color={mode === 'muscle' && hovered === 'biceps' ? '#f39c12' : (mode === 'muscle' ? muscleColor : skinColor)}
                            roughness={0.8}
                        />
                    </mesh>
                    {/* المرفق */}
                    <mesh position={[side * 0.72, 0.25, 0]}>
                        <sphereGeometry args={[0.065, 16, 16]} />
                        <meshStandardMaterial color={skinColor} />
                    </mesh>
                    {/* الساعد */}
                    <mesh position={[side * 0.78, -0.1, 0]} rotation={[0, 0, side * 0.08]}>
                        <cylinderGeometry args={[0.05, 0.07, 0.5, 16]} />
                        <meshStandardMaterial color={skinColor} roughness={0.8} />
                    </mesh>
                    {/* اليد */}
                    <mesh position={[side * 0.82, -0.4, 0]}>
                        <boxGeometry args={[0.08, 0.12, 0.04]} />
                        <meshStandardMaterial color={skinColor} />
                    </mesh>
                </group>
            ))}

            {/* الساقين */}
            {[-0.22, 0.22].map((x, idx) => (
                <group key={idx}>
                    {/* الفخذ */}
                    <mesh position={[x, -0.6, 0]}>
                        <cylinderGeometry args={[0.14 * bodyScale, 0.12 * bodyScale, 0.65, 16]} />
                        <meshStandardMaterial
                            color={mode === 'muscle' && hovered === 'thighs' ? '#f39c12' : (mode === 'muscle' ? muscleColor : '#2c3e50')}
                            roughness={0.6}
                        />
                    </mesh>
                    {/* الركبة */}
                    <mesh position={[x, -1, 0]}>
                        <sphereGeometry args={[0.09, 16, 16]} />
                        <meshStandardMaterial color={mode === 'muscle' ? muscleColor : '#2c3e50'} />
                    </mesh>
                    {/* الساق */}
                    <mesh position={[x, -1.45, 0]}>
                        <cylinderGeometry args={[0.07, 0.09, 0.65, 16]} />
                        <meshStandardMaterial color={mode === 'muscle' ? muscleColor : '#2c3e50'} roughness={0.6} />
                    </mesh>
                    {/* القدم */}
                    <mesh position={[x, -1.82, 0.06]} rotation={[0.1, 0, 0]}>
                        <boxGeometry args={[0.12, 0.08, 0.25]} />
                        <meshStandardMaterial color="#34495e" />
                    </mesh>
                </group>
            ))}

            {/* نقاط العضلات في وضع Muscle */}
            {mode === 'muscle' && muscles.map(muscle => (
                <mesh
                    key={muscle.id}
                    position={muscle.position}
                    onPointerOver={() => setHovered(muscle.id)}
                    onPointerOut={() => setHovered(null)}
                    onClick={() => onMuscleClick(muscle)}
                >
                    <sphereGeometry args={[0.1, 16, 16]} />
                    <meshStandardMaterial
                        color={hovered === muscle.id ? '#f1c40f' : '#e74c3c'}
                        emissive={hovered === muscle.id ? '#f1c40f' : '#e74c3c'}
                        emissiveIntensity={hovered === muscle.id ? 0.8 : 0.3}
                        transparent
                        opacity={0.9}
                    />
                    {hovered === muscle.id && (
                        <Html distanceFactor={8}>
                            <div style={{
                                background: 'rgba(0,0,0,0.9)',
                                color: 'white',
                                padding: '10px 16px',
                                borderRadius: '10px',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                                fontFamily: 'Cairo, sans-serif',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                            }}>
                                <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{muscle.name}</div>
                                <div style={{ fontSize: '12px', opacity: 0.8 }}>{muscle.exercise}</div>
                            </div>
                        </Html>
                    )}
                </mesh>
            ))}
        </group>
    )
}

function BodyViewer({ user, metrics }) {
    const [mode, setMode] = useState('body')
    const [selectedMuscle, setSelectedMuscle] = useState(null)

    const handleMuscleClick = (muscle) => {
        setSelectedMuscle(muscle)
    }

    return (
        <div className="animate-fade-in">
            <div className="body-viewer-container" style={{ height: '500px' }}>
                <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
                    <ambientLight intensity={0.7} />
                    <directionalLight position={[5, 5, 5]} intensity={1} />
                    <directionalLight position={[-5, 3, -5]} intensity={0.5} />
                    <pointLight position={[0, 2, 3]} intensity={0.5} />

                    <HumanBody
                        gender={user.gender}
                        bmi={metrics?.bmi || 22}
                        mode={mode}
                        onMuscleClick={handleMuscleClick}
                    />

                    <OrbitControls
                        enableZoom={true}
                        enablePan={false}
                        minDistance={2}
                        maxDistance={5}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                </Canvas>

                {/* Mode Controls */}
                <div className="body-viewer-controls">
                    <button
                        className={`viewer-btn ${mode === 'body' ? 'active' : ''}`}
                        onClick={() => { setMode('body'); setSelectedMuscle(null); }}
                    >
                        🧍 شكل الجسم
                    </button>
                    <button
                        className={`viewer-btn ${mode === 'muscle' ? 'active' : ''}`}
                        onClick={() => setMode('muscle')}
                    >
                        💪 العضلات
                    </button>
                </div>

                {/* BMI Indicator */}
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    color: 'white',
                    fontFamily: 'Cairo, sans-serif'
                }}>
                    <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>BMI</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{metrics?.bmi}</div>
                </div>
            </div>

            {/* Info Cards */}
            <div style={{ marginTop: '1.5rem' }}>
                {mode === 'body' && (
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon primary">📊</span>
                                حالة الجسم
                            </h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '1rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-lg)'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700' }}>{metrics?.bmi}</div>
                                <div style={{ color: 'var(--text-muted)' }}>مؤشر كتلة الجسم</div>
                                <span className={`badge badge-${metrics?.bmiClass?.color}`}>
                                    {metrics?.bmiClass?.category}
                                </span>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '1rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-lg)'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700' }}>{user.weight}</div>
                                <div style={{ color: 'var(--text-muted)' }}>الوزن الحالي (كجم)</div>
                                <span className="badge badge-primary">
                                    الهدف: {metrics?.idealWeight?.ideal} كجم
                                </span>
                            </div>
                        </div>
                        <p style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: 'var(--primary-50)',
                            borderRadius: 'var(--radius-lg)',
                            color: 'var(--primary-800)',
                            marginBottom: 0
                        }}>
                            💡 {metrics?.bmiClass?.advice}
                        </p>
                    </div>
                )}

                {mode === 'muscle' && (
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title">
                                <span className="card-icon accent">💪</span>
                                {selectedMuscle ? selectedMuscle.name : 'العضلات'}
                            </h3>
                        </div>
                        {selectedMuscle ? (
                            <div>
                                <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                                    <strong>التمرين المقترح:</strong> {selectedMuscle.exercise}
                                </p>
                                <button
                                    className="btn btn-outline"
                                    onClick={() => setSelectedMuscle(null)}
                                >
                                    ← عودة
                                </button>
                            </div>
                        ) : (
                            <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                                🔴 انقر على الدوائر الحمراء في النموذج لمعرفة التمارين المقترحة لكل عضلة
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default BodyViewer
