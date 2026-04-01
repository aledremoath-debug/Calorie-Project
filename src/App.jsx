import { useState, useEffect } from 'react'
import { isLoggedIn, getUser, saveUser, logout } from './utils/storage'
import { calculateAllMetrics } from './utils/calculations'
import RegisterForm from './components/auth/RegisterForm'
import Dashboard from './components/dashboard/Dashboard'

function App() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [metrics, setMetrics] = useState(null)

    useEffect(() => {
        // Simulate loading for smooth transition
        const timer = setTimeout(() => {
            if (isLoggedIn()) {
                const userData = getUser()
                setUser(userData)
                if (userData) {
                    setMetrics(calculateAllMetrics(userData))
                }
            }
            setLoading(false)
        }, 800)
        return () => clearTimeout(timer)
    }, [])

    const handleRegister = (userData) => {
        saveUser(userData)
        setUser(userData)
        setMetrics(calculateAllMetrics(userData))
    }

    const handleLogout = () => {
        logout()
        setUser(null)
        setMetrics(null)
    }

    const handleUpdateUser = (updatedData) => {
        const newUser = { ...user, ...updatedData }
        saveUser(newUser)
        setUser(newUser)
        setMetrics(calculateAllMetrics(newUser))
    }

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-content">
                    <div className="loading-logo">
                        <span className="heart-beat">💚</span>
                    </div>
                    <h2 className="loading-title">التطبيق الصحي الذكي</h2>
                    <div className="loading-bar">
                        <div className="loading-progress"></div>
                    </div>
                    <p className="loading-text">جاري تحميل بياناتك الصحية...</p>
                </div>
            </div>
        )
    }

    if (!user) {
        return <RegisterForm onRegister={handleRegister} />
    }

    return (
        <div className="app">
            <header className="app-header">
                <div className="container header-container">
                    <div className="logo-section">
                        <div className="logo-icon">💚</div>
                        <div>
                            <h1 className="logo-title">التطبيق الصحي الذكي</h1>
                            <p className="logo-subtitle">رحلتك نحو صحة أفضل</p>
                        </div>
                    </div>
                    <div className="user-section">
                        <div className="user-avatar">
                            {user.gender === 'male' ? '👨' : '👩'}
                        </div>
                        <div className="user-info">
                            <span className="user-name">{user.name}</span>
                            <span className="user-goal">
                                {user.goal === 'lose' ? '🎯 خسارة الوزن' :
                                    user.goal === 'gain' ? '💪 زيادة الوزن' : '⚖️ تثبيت الوزن'}
                            </span>
                        </div>
                        <button className="btn-logout" onClick={handleLogout} title="تسجيل الخروج">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            <main className="main-content">
                <Dashboard
                    user={user}
                    metrics={metrics}
                    onUpdateUser={handleUpdateUser}
                />
            </main>

            <footer className="app-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <span className="footer-logo">💚</span>
                            <span>التطبيق الصحي الذكي</span>
                        </div>
                        <p className="footer-copyright">© 2026 جميع الحقوق محفوظة</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
