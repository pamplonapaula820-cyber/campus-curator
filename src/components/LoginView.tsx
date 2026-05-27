import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, User, Lock, BookOpen, Smile, KeyRound, Check, HelpCircle, GraduationCap } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: {
    username: string;
    displayName: string;
    major: string;
    avatar: string;
    points: number;
    publishedCount: number;
    returnedCount: number;
  }) => void;
}

// Preset avatars for high-quality picker
const PRESET_AVATARS = [
  {
    id: 'av-female-1',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'av-male-1',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'av-female-2',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'av-male-2',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'av-female-3',
    url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'av-female-4',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
  }
];

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login State
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register State
  const [regUsername, setRegUsername] = useState('');
  const [regDisplayName, setRegDisplayName] = useState('');
  const [regMajor, setRegMajor] = useState('数字媒体艺术 · 大三');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS[0].url);
  
  // Status message
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);


  const clearMessages = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  // 【问题1修复】localStorage 内置用户，与后端 Supabase 对齐，作为后端不可用时的回退
  const LOCAL_USERS: Record<string, {
    username: string; displayName: string; major: string; avatar: string;
    points: number; publishedCount: number; returnedCount: number; password: string;
  }> = {
    xiaoming: {
      username: 'xiaoming', password: '123',
      displayName: '张小明', major: '数字媒体艺术 · 大三',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_pighG3KG5b9GoPI-3Z3vpleeSRFNRFItgN94avCXu4iEwUsjliOZacxNckCjHVKG56OCMCN7yL8eSPj_8m4irM2rUMbS09QK3dj-g0ob_IYUl2fADoK8Wbh6AiTNK1kAfb2AqVRCNkjuqzjKP1JA1n0VXfNOWbUhF7mj-T5xrxttocB5tM3vu3j-K4XQ4l7-qt52j3cxujdEWCTrBNib97IKvl3ZiH5ZO7b1IhGxvS80-hB_tAsXM924tb-T4VDTfnBSaJJfwWWI',
      points: 1280, publishedCount: 12, returnedCount: 8,
    },
    xiaolu: {
      username: 'xiaolu', password: '123',
      displayName: '林小鹿', major: '软件工程 · 大二',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHuJAHPSuWxIXiKeQ7riqCxuBfr-Ua7Xx9lW_TV9H_p6m48NqK3vLL6TngUT05XYBRG3usmlTm1rGRKgtNszl-ijaEuRxpCUq7GhcB9Z0UAY3cAHXWbf1wIZFvUnx9iAH8NxY5sfJnoa0qpOzWFgVBFYIbzD3DIbeHZoUazQPg-ftEUyzmUf4aWFztTlIgigoBAmhegancrosQsVcreb8YlQQWW7YHJ_UXQ5ZaBYwzwvfOuDDrnF7L8x8AW7WtBKyNuBQn5bVPKIVu',
      points: 4250, publishedCount: 22, returnedCount: 15,
    }
  };

  const tryApiWithLocalFallback = async (
    apiCall: () => Promise<Response>,
    localFallback: () => any
  ) => {
    try {
      const response = await Promise.race([
        apiCall(),
        new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000))
      ]) as Response;
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || '请求失败');
      }
      return await response.json();
    } catch (err: any) {
      // 后端超时/不可用，回退到 localStorage
      const result = localFallback();
      if (!result) throw err;
      return result;
    }
  };

  // Quick seed autofill & login helper
  const handleQuickLogin = async (userType: 'xiaoming' | 'xiaolu') => {
    clearMessages();
    const displayName = userType === 'xiaoming' ? '张小明' : '林小鹿';
    setSuccessMsg(`🚀 快捷通道：正在以 ${displayName} 身份登录...`);
    try {
      const data = await tryApiWithLocalFallback(
        () => fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: userType, password: '123' })
        }),
        () => {
          const u = LOCAL_USERS[userType];
          return u ? {
            username: u.username, displayName: u.displayName, major: u.major,
            avatar: u.avatar, points: u.points, publishedCount: u.publishedCount,
            returnedCount: u.returnedCount
          } : null;
        }
      );
      localStorage.setItem('campus_current_user', JSON.stringify(data));
      onLoginSuccess(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  // Guest mode login helper
  const handleGuestLogin = async () => {
    clearMessages();
    const username = 'guest_' + Math.floor(Math.random() * 100000);
    const guestData = {
      username, password: '123',
      displayName: '访客同学(游客)', major: '校园游客 · 体验模式',
      avatar: PRESET_AVATARS[2].url
    };
    setSuccessMsg('✨ 欢迎使用游客模式！正在代发临时电子通行证并为您登录...');
    try {
      const data = await tryApiWithLocalFallback(
        () => fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(guestData)
        }),
        () => ({
          username, displayName: '访客同学(游客)', major: '校园游客 · 体验模式',
          avatar: PRESET_AVATARS[2].url, points: 100, publishedCount: 0, returnedCount: 0
        })
      );
      localStorage.setItem('campus_current_user', JSON.stringify(data));
      onLoginSuccess(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!loginUsername.trim() || !loginPassword) {
      setErrorMsg('请输入账号及密码！');
      return;
    }

    try {
      const data = await tryApiWithLocalFallback(
        () => fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: loginUsername, password: loginPassword })
        }),
        () => {
          // 【问题1修复】后端不可用时，从内置用户表匹配（仅内置账号支持离线登录）
          const u = LOCAL_USERS[loginUsername.trim()];
          if (u && u.password === loginPassword) {
            return {
              username: u.username, displayName: u.displayName, major: u.major,
              avatar: u.avatar, points: u.points, publishedCount: u.publishedCount,
              returnedCount: u.returnedCount
            };
          }
          return null;
        }
      );
      setSuccessMsg(`🎉 验证成功！欢迎回来，${data.displayName}`);
      setTimeout(() => {
        localStorage.setItem('campus_current_user', JSON.stringify(data));
        onLoginSuccess(data);
      }, 800);
    } catch (err: any) {
      setErrorMsg('账号或密码不正确！提示：可一键使用快捷通行证登录。');
    }
  };

  // Register Handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    if (!regUsername.trim() || !regDisplayName.trim() || !regMajor.trim()) {
      setErrorMsg('请完整填写所有必填字段！');
      return;
    }

    if (regPassword.length < 3) {
      setErrorMsg('为了您的通行安全，密码请至少设置3个字符！');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg('两次输入的密码不一致，请仔细核对！');
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: regUsername.trim(),
          password: regPassword,
          displayName: regDisplayName.trim(),
          major: regMajor.trim(),
          avatar: selectedAvatar
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '注册失败');
      }
      setSuccessMsg('✨ 恭喜！账户创建成功！已经自动为您登录...已获 +100 初始积分奖励');
      setTimeout(() => {
        localStorage.setItem('campus_current_user', JSON.stringify(data));
        onLoginSuccess(data);
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden">
      {/* Decorative campus ambient blurs */}
      <div className="absolute top-1/4 -left-16 w-72 h-72 rounded-full bg-primary/8 opacity-20 blur-3xl rounded-3xl"></div>
      <div className="absolute bottom-1/4 -right-16 w-72 h-72 rounded-full bg-[#006976]/10 opacity-15 blur-3xl rounded-3xl"></div>

      {/* Main card panel */}
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,105,118,0.06)] border border-[#006976]/5 p-8 relative z-10 space-y-8">
        
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-container/25 text-primary shadow-sm mb-2">
            <GraduationCap className="w-6 h-6 stroke-[2.2]" />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-primary font-headline">校园拾光</h2>
          <p className="text-xs text-on-surface-variant font-medium">
            失物相认 · 温暖传递，一个有温度的校园互助社区
          </p>
        </div>

        {/* Dynamic selector Tab */}
        <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => {
              setActiveTab('login');
              clearMessages();
            }}
            className={`py-3 text-xs font-bold font-headline rounded-xl transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            本尊密码登录
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              clearMessages();
            }}
            className={`py-3 text-xs font-bold font-headline rounded-xl transition-all cursor-pointer ${
              activeTab === 'register'
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            开启新通行证
          </button>
        </div>

        {/* Global Notifications */}
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-100 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping shrink-0"></span>
            <span>{errorMsg}</span>
          </motion.div>
        )}
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-teal-50 text-teal-700 rounded-xl text-xs font-bold border border-teal-100 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-ping shrink-0"></span>
            <span>{successMsg}</span>
          </motion.div>
        )}

        {/* Form Contents */}
        {activeTab === 'login' ? (
          /* Login Form */
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  通行证账号
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="请输入您的学号 / 账户名"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 pl-11 pr-4 text-xs font-medium placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  通行口令
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-4 h-4" />
                  <input
                    type="password"
                    required
                    placeholder="请输入对应的登录密码"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 pl-11 pr-4 text-xs font-medium placeholder:text-on-surface-variant/30 focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-opacity-95 text-on-primary py-3.5 rounded-xl font-bold text-xs shadow-md shadow-primary/10 hover:scale-[1.01] active:scale-95 transition-all text-center cursor-pointer flex items-center justify-center gap-1"
            >
              识别签发并登录 <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 rounded-xl font-bold text-xs border border-slate-200 hover:scale-[1.01] active:scale-[0.98] transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Smile className="w-4 h-4 text-emerald-600 animate-bounce" />
              游客模式一键登录 (免密码)
            </button>
          </form>
        ) : (
          /* Register Form */
          <form onSubmit={handleRegister} className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
            <div className="space-y-4">
              {/* Username */}
              <div className="space-y-1">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  设置学号/用户名 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="用于登录，如 student123"
                    className="w-full bg-slate-50 border-none rounded-xl py-3 pl-11 pr-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                  />
                </div>
              </div>

              {/* Display Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  平台展示姓名 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Smile className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={regDisplayName}
                    onChange={(e) => setRegDisplayName(e.target.value)}
                    placeholder="例如：张同学、陈学姐"
                    className="w-full bg-slate-50 border-none rounded-xl py-3 pl-11 pr-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                  />
                </div>
              </div>

              {/* Major */}
              <div className="space-y-1">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  所属专业与年级 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={regMajor}
                    onChange={(e) => setRegMajor(e.target.value)}
                    placeholder="如：数字媒体艺术 · 大三"
                    className="w-full bg-slate-50 border-none rounded-xl py-3 pl-11 pr-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                  />
                </div>
              </div>

              {/* Avatar Selection Grid */}
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                  选择面孔头像 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {PRESET_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setSelectedAvatar(av.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedAvatar === av.url
                          ? 'border-primary ring-2 ring-primary-container scale-105 shadow-sm'
                          : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img src={av.url} alt="preset-avatar" className="w-full h-full object-cover" />
                      {selectedAvatar === av.url && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white drop-shadow" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Passwords */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                    设置口令密码
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-primary opacity-50 w-3.5 h-3.5" />
                    <input
                      type="password"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="设置密码"
                      className="w-full bg-slate-50 border-none rounded-xl py-3 pl-9 pr-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black tracking-widest text-on-surface-variant uppercase px-1 block">
                    确认口令密码
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-primary opacity-50 w-3.5 h-3.5" />
                    <input
                      type="password"
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="确认密码"
                      className="w-full bg-slate-50 border-none rounded-xl py-3 pl-9 pr-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-bold text-xs shadow-md shadow-teal-700/10 hover:scale-[1.01] active:scale-95 transition-all text-center cursor-pointer flex items-center justify-center gap-1"
            >
              核发通行证并登入 <Smile className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Quick Demo Access and autofills */}
        <div className="border-t border-slate-100 pt-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-on-surface-variant px-1 font-semibold">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
              学子快捷通行证 (一键模拟登录)
            </span>
            <HelpCircle className="w-3.5 h-3.5 opacity-50 cursor-help" title="方便测试：直接使用内置经典人物无需键入通行口令" />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('xiaoming')}
              type="button"
              className="group flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-slate-50 to-primary/3 border border-slate-100 hover:border-primary/15 transition-all text-left shadow-sm hover:shadow-md cursor-pointer"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_pighG3KG5b9GoPI-3Z3vpleeSRFNRFItgN94avCXu4iEwUsjliOZacxNckCjHVKG56OCMCN7yL8eSPj_8m4irM2rUMbS09QK3dj-g0ob_IYUl2fADoK8Wbh6AiTNK1kAfb2AqVRCNkjuqzjKP1JA1n0VXfNOWbUhF7mj-T5xrxttocB5tM3vu3j-K4XQ4l7-qt52j3cxujdEWCTrBNib97IKvl3ZiH5ZO7b1IhGxvS80-hB_tAsXM924tb-T4VDTfnBSaJJfwWWI" 
                alt="Xiaoming profile" 
                className="w-8 h-8 rounded-full border border-primary/10 object-cover shrink-0 group-hover:scale-105 transition-transform" 
              />
              <div className="min-w-0">
                <p className="text-[11px] font-black text-primary truncate group-hover:text-primary-dim">张小明</p>
                <p className="text-[9px] text-on-surface-variant truncate opacity-80">1280 积分 · 综学</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('xiaolu')}
              type="button"
              className="group flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-slate-50 to-teal-500/3 border border-slate-100 hover:border-teal-500/15 transition-all text-left shadow-sm hover:shadow-md cursor-pointer"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHuJAHPSuWxIXiKeQ7riqCxuBfr-Ua7Xx9lW_TV9H_p6m48NqK3vLL6TngUT05XYBRG3usmlTm1rGRKgtNszl-ijaEuRxpCUq7GhcB9Z0UAY3cAHXWbf1wIZFvUnx9iAH8NxY5sfJnoa0qpOzWFgVBFYIbzD3DIbeHZoUazQPg-ftEUyzmUf4aWFztTlIgigoBAmhegancrosQsVcreb8YlQQWW7YHJ_UXQ5ZaBYwzwvfOuDDrnF7L8x8AW7WtBKyNuBQn5bVPKIVu" 
                alt="Xiaolu profile" 
                className="w-8 h-8 rounded-full border border-teal-500/10 object-cover shrink-0 group-hover:scale-105 transition-transform" 
              />
              <div className="min-w-0">
                <p className="text-[11px] font-black text-teal-700 truncate group-hover:text-teal-900">林小鹿</p>
                <p className="text-[9px] text-on-surface-variant truncate opacity-80">4250 积分 · 信工</p>
              </div>
            </button>
          </div>
        </div>

        {/* Security assurance */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-on-surface-variant opacity-60 text-center select-none font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          本互助通道采用校园端对端口令保护安全核验
        </div>
        
      </div>
    </div>
  );
}
