import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const { signIn, signUp, resetPassword } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            if (isLogin) {
                await signIn(email, password);
            } else {
                await signUp(email, password, fullName);
                setMessage('註冊成功！您現在可以使用此帳號登入。');
                setIsLogin(true); // Switch to login mode after signup
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || '操作失敗，請稍後再試。');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!email) {
            setError('請輸入您的電子郵件地址');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');

        try {
            await resetPassword(email);
            setMessage('密碼重置郵件已發送，請檢查您的信箱。');
        } catch (err: any) {
            setError(err.message || '發送失敗，請稍後再試。');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-green-500 selection:text-white flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-500/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse-slow delay-1000 pointer-events-none"></div>

            {/* Back Button */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-6 left-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2 z-20"
            >
                <i className="fa-solid fa-arrow-left"></i>
                <span>返回首頁</span>
            </button>

            <div className="max-w-md w-full relative z-10">
                {/* Logo and Title */}
                <div className="text-center mb-8 animate-fade-in-up">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl mb-6 shadow-lg shadow-green-500/20">
                        <i className="fa-solid fa-leaf text-white text-3xl"></i>
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            NetZeroPath
                        </h1>
                        <span className="text-lg font-medium text-slate-400 border-l border-slate-600 pl-4 ml-2 tracking-wide">
                            ESG x Agent
                        </span>
                    </div>
                    <p className="text-slate-400">
                        {isLogin ? '登入您的帳號以繼續' : '建立您的 NetZeroPath 帳號'}
                    </p>
                </div>

                {/* Auth Form Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl animate-fade-in-up delay-100">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    姓名
                                </label>
                                <div className="relative">
                                    <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:border-green-500 text-white placeholder-slate-500 transition-all outline-none"
                                        placeholder="請輸入您的姓名"
                                        required={!isLogin}
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                電子郵件
                            </label>
                            <div className="relative">
                                <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:border-green-500 text-white placeholder-slate-500 transition-all outline-none"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                密碼
                            </label>
                            <div className="relative">
                                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500/50 focus:border-green-500 text-white placeholder-slate-500 transition-all outline-none"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                            </div>
                            {!isLogin && (
                                <p className="mt-2 text-xs text-slate-500">
                                    密碼長度至少需為 6 個字元
                                </p>
                            )}
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
                                <i className="fa-solid fa-circle-exclamation mt-0.5"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        {message && (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
                                <i className="fa-solid fa-circle-check mt-0.5"></i>
                                <span>{message}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <i className="fa-solid fa-circle-notch fa-spin"></i>
                                    處理中...
                                </span>
                            ) : isLogin ? (
                                '登入系統'
                            ) : (
                                '註冊帳號'
                            )}
                        </button>
                    </form>

                    {/* Footer Actions */}
                    <div className="mt-6 pt-6 border-t border-white/10 text-center space-y-4">
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                                setMessage('');
                            }}
                            className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
                        >
                            {isLogin ? (
                                <>還沒有帳號？ <span className="text-green-400 hover:underline">立即註冊</span></>
                            ) : (
                                <>已有帳號？ <span className="text-green-400 hover:underline">返回登入</span></>
                            )}
                        </button>

                        {isLogin && (
                            <div>
                                <button
                                    onClick={handleResetPassword}
                                    disabled={loading}
                                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
                                >
                                    忘記密碼？
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Copyright */}
                <div className="mt-8 text-center text-xs text-slate-600">
                    <p>&copy; {new Date().getFullYear()} NetZeroPath. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};
