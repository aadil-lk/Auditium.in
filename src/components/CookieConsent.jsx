import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [isDismissed, setIsDismissed] = useState(() => {
        return localStorage.getItem('cookie-consent-dismissed') === 'true';
    });

    useEffect(() => {
        if (isDismissed) return;

        const handleScroll = () => {
            if (window.scrollY > 400) {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isDismissed]);

    const handleAccept = () => {
        setIsVisible(false);
        setIsDismissed(true);
        localStorage.setItem('cookie-consent-dismissed', 'true');
    };

    if (isDismissed || !isVisible) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '24px',
            left: '24px',
            right: '24px',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            animation: 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
            <div style={{
                background: '#0a0a0a',
                color: '#ffffff',
                padding: '32px 40px',
                borderRadius: '4px',
                maxWidth: '1200px',
                width: '100%',
                boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
                <h3 style={{
                    fontSize: '15px',
                    fontWeight: 700,
                    marginBottom: '20px',
                    letterSpacing: '0.5px'
                }}>
                    Cookie consent
                </h3>

                <p style={{
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: '#cbd5e1',
                    marginBottom: '28px',
                    maxWidth: '1000px'
                }}>
                    We use cookies to recognize your repeated visits and preferences, as well as to measure the effectiveness of our documentation and whether users find what they're searching for. With your consent, you're helping us to make our documentation better.
                </p>

                {showSettings && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '28px',
                        fontSize: '14px',
                        fontWeight: 600,
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <div style={{
                            background: '#10b981',
                            borderRadius: '50%',
                            width: '18px',
                            height: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Check size={12} color="white" strokeWidth={4} />
                        </div>
                        Google Analytics
                    </div>
                )}

                <div style={{ display: 'flex', gap: '16px' }}>
                    <button
                        onClick={handleAccept}
                        style={{
                            background: '#5c85d6',
                            color: 'white',
                            border: 'none',
                            padding: '12px 32px',
                            borderRadius: '2px',
                            fontSize: '14px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#4a74c9'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#5c85d6'}
                    >
                        Accept
                    </button>
                    {!showSettings && (
                        <button
                            onClick={() => setShowSettings(true)}
                            style={{
                                background: 'transparent',
                                color: 'white',
                                border: '1.5px solid white',
                                padding: '12px 32px',
                                borderRadius: '2px',
                                fontSize: '14px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            Manage settings
                        </button>
                    )}
                </div>
            </div>

            <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default CookieConsent;
