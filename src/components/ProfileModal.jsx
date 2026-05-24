import { User, X } from 'lucide-react'
import { useState, useEffect } from 'react'

function ProfileModal({ isOpen, onClose, userName, onSaveName }) {
    const [name, setName] = useState(userName || 'Workspace Admin')
    const [email, setEmail] = useState('aadil.lakhpatwalaa@gmail.com')

    useEffect(() => {
        if (isOpen && userName) {
            setName(userName)
        }
    }, [isOpen, userName])

    if (!isOpen) return null

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(15, 23, 42, 0.4)',
                backdropFilter: 'blur(4px)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'fadeIn 0.2s ease-out',
                padding: '20px'
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#8b5cf6'; e.currentTarget.style.boxShadow = '0 30px 60px -12px rgba(139, 92, 246, 0.15)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(15, 23, 42, 0.25)'; }}
                style={{
                    background: '#ffffff',
                    borderRadius: '24px',
                    width: '100%',
                    maxWidth: '800px',
                    padding: '32px',
                    boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
                    position: 'relative',
                    border: '2px solid #e2e8f0',
                    color: '#0f172a',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <h3 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Edit profile</h3>
                    <button
                        onClick={onClose}
                        style={{ background: '#f1f5f9', border: '1.5px solid transparent', color: '#64748b', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#0f172a';
                            e.currentTarget.style.borderColor = '#64748b';
                            e.currentTarget.style.transform = 'scale(1.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#64748b';
                            e.currentTarget.style.borderColor = 'transparent';
                            e.currentTarget.style.transform = 'scale(1)';
                        }}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Big Avatar */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 12px 30px -5px rgba(139, 92, 246, 0.4)'
                    }}>
                        <User size={50} color="white" />
                    </div>
                </div>

                {/* Form Fields */}
                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, color: '#475569', marginBottom: '10px' }}>
                        Display name
                    </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            background: '#ffffff',
                            border: '1.5px solid #cbd5e1',
                            borderRadius: '16px',
                            padding: '14px 20px',
                            color: '#0f172a',
                            fontSize: '17px',
                            fontFamily: 'inherit',
                            outline: 'none',
                            transition: 'all 0.3s',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
                        }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#8b5cf6'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.15)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.02)'; }}
                        onMouseOver={(e) => { if (document.activeElement !== e.currentTarget) e.currentTarget.style.borderColor = '#8b5cf6'; }}
                        onMouseOut={(e) => { if (document.activeElement !== e.currentTarget) e.currentTarget.style.borderColor = '#cbd5e1'; }}
                    />
                </div>

                <div style={{ marginBottom: '28px' }}>
                    <label style={{ display: 'block', fontSize: '15px', fontWeight: 700, color: '#475569', marginBottom: '10px' }}>
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={email}
                        readOnly
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '16px',
                            padding: '14px 20px',
                            color: '#64748b',
                            fontSize: '17px',
                            fontFamily: 'inherit',
                            outline: 'none',
                            cursor: 'not-allowed'
                        }}
                    />
                </div>

                <p style={{ fontSize: '15px', color: '#64748b', textAlign: 'center', lineHeight: 1.6, marginBottom: '32px' }}>
                    Update your profile information to personalize your Auditium experience.
                </p>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '16px' }}>
                    <button
                        onClick={onClose}
                        style={{
                            flex: 1,
                            background: '#ffffff',
                            border: '1.5px solid #cbd5e1',
                            color: '#475569',
                            padding: '16px 0',
                            borderRadius: '16px',
                            fontWeight: 700,
                            fontSize: '17px',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.color = '#0f172a'; e.currentTarget.style.borderColor = '#64748b';
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 12px 25px -5px rgba(0, 0, 0, 0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#cbd5e1';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            if (onSaveName) onSaveName(name)
                            onClose()
                        }}
                        style={{
                            flex: 1,
                            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
                            border: '1.5px solid transparent',
                            color: 'white',
                            padding: '16px 0',
                            borderRadius: '16px',
                            fontWeight: 700,
                            fontSize: '17px',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.2)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 12px 30px -5px rgba(15, 23, 42, 0.4)';
                            e.currentTarget.style.borderColor = '#8b5cf6';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(15, 23, 42, 0.2)';
                            e.currentTarget.style.borderColor = 'transparent';
                        }}
                    >
                        Save changes
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProfileModal
