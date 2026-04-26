 import React from 'react';

function WeatherApp() {
    const [city, setCity] = React.useState('Khiva');
    const [weather, setWeather] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    const quickCities = ['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Namangan'];

    async function fetchWeather(targetCity = city) {
        setError('');
        setLoading(true);
        try {
            const response = await fetch(`https://wttr.in/${targetCity}?format=j1`);
            if (!response.ok) throw new Error('Shahar topilmadi');
            const data = await response.json();
            setWeather(data);
            setCity(targetCity);
        } catch (err) {
            setError(err.message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    }

    React.useEffect(() => {
        fetchWeather();
        const interval = setInterval(() => fetchWeather(), 60000);
        return () => clearInterval(interval);
    }, []);

    const getTempAlert = (temp) => {
        if (temp < 5) return "🥶 Juda sovuq!";
        if (temp > 30) return "🥵 Juda issiq!";
        return null;
    };

    const styles = {
        container: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at top right, #1e293b, #0f172a)',
            fontFamily: "'Segoe UI', Roboto, sans-serif",
            padding: '20px',
            color: '#f8fafc',
        },
        glassCard: {
            width: '100%',
            maxWidth: '450px',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '30px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        },
        header: {
            textAlign: 'center',
            fontSize: '24px',
            fontWeight: '700',
            letterSpacing: '1px',
            marginBottom: '25px',
            background: 'linear-gradient(to right, #38bdf8, #818cf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
        },
        searchArea: {
            position: 'relative',
            marginBottom: '20px',
        },
        input: {
            width: '100%',
            padding: '14px 20px',
            background: 'rgba(255, 255, 255, 0.07)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            color: '#fff',
            fontSize: '16px',
            outline: 'none',
            transition: '0.3s',
            boxSizing: 'border-box',
        },
        neonButton: {
            marginTop: '10px',
            width: '100%',
            padding: '14px',
            background: 'linear-gradient(45deg, #0ea5e9, #6366f1)',
            border: 'none',
            borderRadius: '14px',
            color: 'white',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)',
            transition: '0.3s',
        },
        quickCityTag: {
            display: 'inline-block',
            padding: '6px 12px',
            margin: '4px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            fontSize: '12px',
            cursor: 'pointer',
            border: '1px solid transparent',
            transition: '0.2s',
        },
        mainTemp: {
            fontSize: '72px',
            fontWeight: '800',
            textAlign: 'center',
            margin: '20px 0',
            textShadow: '0 0 20px rgba(255,255,255,0.2)',
        },
        infoGrid: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginTop: '25px',
        },
        infoBox: {
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '15px',
            borderRadius: '18px',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.05)',
        },
        alert: {
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid #ef4444',
            color: '#fca5a5',
            padding: '10px',
            borderRadius: '10px',
            textAlign: 'center',
            marginBottom: '15px',
            fontSize: '14px',
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.glassCard}>
                <h1 style={styles.header}>WEATHER PRO</h1>

                <div style={{textAlign: 'center', marginBottom: '15px'}}>
                    {quickCities.map(c => (
                        <span 
                            key={c} 
                            style={styles.quickCityTag}
                            onClick={() => fetchWeather(c)}
                            onMouseEnter={(e) => e.target.style.borderColor = '#38bdf8'}
                            onMouseLeave={(e) => e.target.style.borderColor = 'transparent'}
                        >
                            {c}
                        </span>
                    ))}
                </div>

                <div style={styles.searchArea}>
                    <input 
                        style={styles.input}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
                        placeholder="Shahar nomi..."
                    />
                    <button 
                        style={styles.neonButton}
                        onClick={() => fetchWeather()}
                        onMouseOver={(e) => e.target.style.filter = 'brightness(1.2)'}
                        onMouseOut={(e) => e.target.style.filter = 'brightness(1)'}
                    >
                        {loading ? 'Yuklanmoqda...' : 'Yangilash'}
                    </button>
                </div>

                {error && <div style={styles.alert}>{error}</div>}

                {weather && !loading && (
                    <div>
                        {getTempAlert(weather.current_condition[0].temp_C) && (
                            <div style={styles.alert}>{getTempAlert(weather.current_condition[0].temp_C)}</div>
                        )}
                        
                        <div style={{textAlign: 'center', color: '#94a3b8', letterSpacing: '2px'}}>
                            {city.toUpperCase()}
                        </div>
                        
                        <div style={styles.mainTemp}>
                            {weather.current_condition[0].temp_C}°
                        </div>

                        <div style={{textAlign: 'center', color: '#38bdf8', marginBottom: '20px'}}>
                            {weather.current_condition[0].weatherDesc[0].value}
                        </div>


                        <div style={styles.infoGrid}>
                            <div style={styles.infoBox}>
                                <div style={{fontSize: '12px', color: '#94a3b8'}}>NAMILIK</div>
                                <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.current_condition[0].humidity}%</div>
                            </div>
                            <div style={styles.infoBox}>
                                <div style={{fontSize: '12px', color: '#94a3b8'}}>SHAMOL</div>
                                <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.current_condition[0].windspeedKmph} km/h</div>
                            </div>
                            <div style={styles.infoBox}>
                                <div style={{fontSize: '12px', color: '#94a3b8'}}>HIS ETILADI</div>
                                <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.current_condition[0].FeelsLikeC}°</div>
                            </div>
                            <div style={styles.infoBox}>
                                <div style={{fontSize: '12px', color: '#94a3b8'}}>KO'RINISH</div>
                                <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.current_condition[0].visibility} km</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default WeatherApp;