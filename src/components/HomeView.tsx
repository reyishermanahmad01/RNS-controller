import React from 'react';
import {
  Bluetooth, BluetoothConnected, CarFront, ChevronRight, Clock, Cpu,
  Grid3X3, Layers, Palette, Radio, ScanBarcode, Settings2, Shield,
  Sparkles, Sun, Wifi, Zap,
} from 'lucide-react';
import { ControllerState, NavTab, RgbMode, UserRole } from '../types/controller';
import { BleSessionInfo } from '../utils/bluetoothController';
import { AppBrandLogo } from './IconRegistry';

interface HomeViewProps {
  state: ControllerState;
  allModes: RgbMode[];
  role: UserRole;
  bleSession: BleSessionInfo;
  accentHex: string;
  onOpenTab: (tab: NavTab) => void;
  onOpenDeviceManager: () => void;
  onOpenBarcodeScanner: () => void;
  onTriggerWelcome: () => void;
}

const QuickAction: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  detail: string;
  onClick: () => void;
  tone?: 'cyan' | 'red' | 'violet';
}> = ({ icon: Icon, title, detail, onClick, tone = 'cyan' }) => {
  const tones = {
    cyan: 'text-cyan-300 bg-cyan-400/10 border-cyan-300/20 hover:border-cyan-300/50',
    red: 'text-rose-300 bg-rose-400/10 border-rose-300/20 hover:border-rose-300/50',
    violet: 'text-violet-300 bg-violet-400/10 border-violet-300/20 hover:border-violet-300/50',
  };
  return (
    <button type="button" onClick={onClick}
      className={`group flex min-w-0 items-center gap-3 rounded-2xl border bg-[#101827]/90 p-3 text-left transition-all hover:-translate-y-0.5 ${tones[tone]}`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/30">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-bold text-slate-100">{title}</span>
        <span className="mt-1 block truncate text-[10px] text-slate-400">{detail}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:translate-x-0.5" />
    </button>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({
  state, allModes, role, bleSession, accentHex,
  onOpenTab, onOpenDeviceManager, onOpenBarcodeScanner, onTriggerWelcome,
}) => {
  const activeMode = allModes.find((mode) => mode.id === state.activeModeId) || allModes[0];
  const activeProfile = state.adminControllers.profiles.find(
    (profile) => profile.id === state.adminControllers.activeProfileId
  ) || state.adminControllers.profiles[0];
  const wifiConnected = state.device.connectionStatus === 'connected';
  const bleConnected = bleSession.connected;
  const connected = wifiConnected || bleConnected;
  const activeTitle = state.ledMatrix?.enabled
    ? 'LED Matrix'
    : state.autoBelang?.enabled
      ? 'Mode Belang Otomatis'
      : state.combinationEnabled
        ? 'Kombinasi Multi-Mode'
        : state.solidStayActive
          ? 'Warna Statis'
          : activeMode?.name || 'Aurora Dual';
  const activeDetail = state.ledMatrix?.enabled
    ? state.ledMatrix.category === 'eyes' ? `Digital Eyes · ${state.ledMatrix.eyeExpression}` : state.ledMatrix.matrixEffect
    : state.autoBelang?.enabled
      ? `${state.autoBelang.colorCount} warna · ${state.autoBelang.stripeCount} belang`
      : state.combinationEnabled
        ? `Kiri ${state.combo.leftModes.length} mode · Kanan ${state.combo.rightModes.length} mode`
        : activeMode?.description || 'Sistem pencahayaan siap digunakan';

  return (
    <div className="space-y-4 pb-2">
      <section className="relative overflow-hidden rounded-[26px] border border-cyan-300/20 bg-[#090f1b] p-4 shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <AppBrandLogo logoPreset={state.customization.logoPreset}
              customLogoUrl={state.customization.customLogoUrl}
              accentHex={accentHex} className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="font-display text-lg font-black tracking-[0.12em] text-white">
                {state.customization.appName || 'RNS CONTROLLER'}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                Automotive Lighting System
              </div>
            </div>
          </div>
          <button type="button" onClick={onTriggerWelcome}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 hover:border-cyan-300/40 hover:text-cyan-200"
            aria-label="Buka welcome">
            <Sparkles className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <button type="button" onClick={onOpenDeviceManager}
            className={`inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-[10px] font-bold ${connected ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-white/10 bg-white/[0.04] text-slate-300'}`}>
            {bleConnected ? <BluetoothConnected className="h-3.5 w-3.5" /> : wifiConnected ? <Wifi className="h-3.5 w-3.5" /> : <Radio className="h-3.5 w-3.5" />}
            {bleConnected ? `BLUETOOTH · ${bleSession.deviceName}` : wifiConnected ? `WI-FI · ${state.device.ipAddress}` : 'BELUM TERHUBUNG'}
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-current" />
          </button>
          <button type="button" onClick={onOpenBarcodeScanner}
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[10px] font-semibold text-slate-300 hover:border-cyan-300/40">
            <ScanBarcode className="h-3.5 w-3.5 text-cyan-300" /> SCAN MODUL
          </button>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[26px] border border-cyan-300/20 bg-[#070c16] px-3 pb-4 pt-4"
        style={{ backgroundImage: 'radial-gradient(ellipse at 50% 72%, rgba(14,165,233,.17), transparent 58%), linear-gradient(135deg, rgba(30,41,59,.24), transparent 55%)' }}>
        <div className="relative z-10 flex items-start justify-between px-2">
          <div>
            <div className="text-[9px] font-black tracking-[0.3em] text-cyan-300">RNS AUTOMOTIVE</div>
            <h2 className="mt-1 font-display text-sm font-extrabold tracking-[0.16em] text-white">REAR LIGHT CONTROL</h2>
          </div>
          <span className="rounded-full border border-violet-300/20 bg-violet-300/10 px-2.5 py-1 text-[9px] font-bold tracking-wider text-violet-200">V2 CONCEPT</span>
        </div>
        <div className="relative mx-auto mt-1 max-w-xl">
          <div className="pointer-events-none absolute inset-x-[12%] bottom-2 h-10 rounded-[50%] bg-cyan-400/20 blur-2xl" />
          <svg viewBox="0 0 640 250" role="img" aria-label="Tampak belakang mobil sport dengan lampu LED neon merah dan ungu" className="relative z-10 h-auto w-full">
            <defs>
              <linearGradient id="rns-v2-body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#34445b" /><stop offset=".45" stopColor="#172337" /><stop offset="1" stopColor="#080d17" />
              </linearGradient>
              <linearGradient id="rns-v2-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#142c43" /><stop offset="1" stopColor="#080e19" />
              </linearGradient>
              <linearGradient id="rns-v2-left" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fb7185" /><stop offset=".55" stopColor="#f43f5e" /><stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="rns-v2-right" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#a855f7" /><stop offset=".45" stopColor="#ec4899" /><stop offset="1" stopColor="#fb7185" />
              </linearGradient>
              <filter id="rns-v2-glow" x="-60%" y="-120%" width="220%" height="340%">
                <feGaussianBlur stdDeviation="7" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <ellipse cx="320" cy="216" rx="220" ry="13" fill="#22d3ee" opacity=".10" />
            <path d="M93 174 L116 116 Q127 91 170 78 L244 49 Q320 27 396 49 L470 78 Q513 91 524 116 L547 174 Q551 190 530 198 Q320 222 110 198 Q89 190 93 174Z" fill="url(#rns-v2-body)" stroke="#52647d" strokeWidth="2.5" />
            <path d="M190 83 Q320 44 450 83 L480 119 L160 119Z" fill="url(#rns-v2-glass)" stroke="#3b526d" strokeWidth="2" />
            <path d="M320 54 L320 118" stroke="#31445d" strokeWidth="2" />
            <path d="M125 132 Q183 113 267 130 L279 166 Q199 158 119 177Z" fill="#090f1a" stroke="#384a61" strokeWidth="2" />
            <path d="M515 132 Q457 113 373 130 L361 166 Q441 158 521 177Z" fill="#090f1a" stroke="#384a61" strokeWidth="2" />
            <path d="M132 140 Q192 123 260 139 L267 153 Q195 145 129 165Z" fill="none" stroke="url(#rns-v2-left)" strokeWidth="9" strokeLinecap="round" filter="url(#rns-v2-glow)" />
            <path d="M508 140 Q448 123 380 139 L373 153 Q445 145 511 165Z" fill="none" stroke="url(#rns-v2-right)" strokeWidth="9" strokeLinecap="round" filter="url(#rns-v2-glow)" />
            <path d="M145 145 Q198 133 252 145 M495 145 Q442 133 388 145" fill="none" stroke="#fff1f2" strokeWidth="1.7" opacity=".85" />
            <path d="M282 164 L358 164 L370 184 L270 184Z" fill="#0a111d" stroke="#53657c" strokeWidth="1.5" />
            <text x="320" y="179" textAnchor="middle" fill="#d8f7ff" fontSize="12" fontWeight="800" letterSpacing="4">RNS</text>
            <path d="M110 202 Q320 228 530 202" fill="none" stroke="#67e8f9" strokeOpacity=".4" strokeWidth="2" />
            <path d="M150 215 Q320 237 490 215" fill="none" stroke="#a855f7" strokeOpacity=".18" strokeWidth="3" />
          </svg>
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-2 px-1">
          <button type="button" onClick={() => onOpenTab('belang')}
            className="rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-3 py-2 text-left hover:bg-rose-400/[0.12]">
            <span className="block text-[9px] font-black tracking-[0.2em] text-rose-300">KIRI</span>
            <span className="mt-0.5 block text-xs font-bold text-slate-100">Left Lighting</span>
            <span className="mt-1 block text-[9px] text-slate-400">Atur sisi kiri <ChevronRight className="inline h-3 w-3" /></span>
          </button>
          <button type="button" onClick={() => onOpenTab('belang')}
            className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.07] px-3 py-2 text-right hover:bg-cyan-400/[0.12]">
            <span className="block text-[9px] font-black tracking-[0.2em] text-cyan-300">KANAN</span>
            <span className="mt-0.5 block text-xs font-bold text-slate-100">Right Lighting</span>
            <span className="mt-1 block text-[9px] text-slate-400">Atur sisi kanan <ChevronRight className="inline h-3 w-3" /></span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-white/[0.08] bg-[#101827] p-3">
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400"><Zap className="h-3.5 w-3.5 text-cyan-300" /> MODE AKTIF</div>
          <div className="mt-2 truncate text-sm font-extrabold text-white">{activeTitle}</div>
          <div className="mt-1 line-clamp-2 text-[10px] text-slate-400">{activeDetail}</div>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#101827] p-3">
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400"><Cpu className="h-3.5 w-3.5 text-violet-300" /> PERANGKAT</div>
          <div className="mt-2 truncate text-sm font-extrabold text-white">{activeProfile?.name || state.device.boardName || 'RNS Module'}</div>
          <div className="mt-1 text-[10px] text-slate-400">{connected ? 'Terhubung' : 'Mode simulasi · belum terhubung'}</div>
        </div>
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <div>
            <h3 className="text-sm font-extrabold text-white">Kontrol Cepat</h3>
            <p className="mt-0.5 text-[10px] text-slate-500">Pilih fitur untuk mengatur pencahayaan</p>
          </div>
          <span className="text-[9px] font-bold tracking-[0.18em] text-cyan-300">RNS V2</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <QuickAction icon={Palette} title="RGB Controller" detail={`${allModes.length} mode · warna · speed`} onClick={() => onOpenTab('rgb')} />
          <QuickAction icon={Layers} title="Mode Belang" detail="Kombinasi kiri dan kanan" tone="red" onClick={() => onOpenTab('belang')} />
          <QuickAction icon={Sun} title="White Full" detail="Running · strobo · efek" onClick={() => onOpenTab('white')} />
          <QuickAction icon={Grid3X3} title="LED Matrix" detail="Digital eyes dan teks" tone="violet" onClick={() => onOpenTab('matrix')} />
          <QuickAction icon={Sparkles} title="Sinyal & Rem" detail="Sein · hazard · rem · mundur" tone="red" onClick={() => onOpenTab('sinyal')} />
          <QuickAction icon={Settings2} title={role === 'admin' ? 'Admin Studio' : 'Pengaturan LED'} detail={role === 'admin' ? 'Kelola sistem dan animasi' : 'Konfigurasi perangkat'} tone="violet" onClick={() => onOpenTab(role === 'admin' ? 'admin' : 'led')} />
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => onOpenTab('belang')} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101827] px-2 text-[10px] font-bold text-slate-300 hover:border-cyan-300/40"><Layers className="h-3.5 w-3.5 text-cyan-300" /> Kombinasi</button>
        <button type="button" onClick={() => onOpenTab('schedule')} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101827] px-2 text-[10px] font-bold text-slate-300 hover:border-cyan-300/40"><Clock className="h-3.5 w-3.5 text-cyan-300" /> Jadwal</button>
        <button type="button" onClick={onOpenDeviceManager} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101827] px-2 text-[10px] font-bold text-slate-300 hover:border-cyan-300/40"><Bluetooth className="h-3.5 w-3.5 text-cyan-300" /> Koneksi</button>
      </section>
    </div>
  );
};
