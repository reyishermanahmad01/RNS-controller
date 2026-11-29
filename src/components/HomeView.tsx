import React from 'react';
import {
  Bluetooth,
  BluetoothConnected,
  Clock,
  Cpu,
  Grid,
  Layers,
  Music,
  Palette,
  Radio,
  ScanBarcode,
  Shield,
  Sliders,
  Sparkles,
  Sun,
  Wifi,
  ChevronRight,
  Zap,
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

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  allModes,
  role,
  bleSession,
  accentHex,
  onOpenTab,
  onOpenDeviceManager,
  onOpenBarcodeScanner,
  onTriggerWelcome,
}) => {
  const activeMode = allModes.find((m) => m.id === state.activeModeId) || allModes[0];
  const activeProfile = state.adminControllers.profiles.find(
    (p) => p.id === state.adminControllers.activeProfileId
  ) || state.adminControllers.profiles[0];
  const wifiConnected = state.device.connectionStatus === 'connected';
  const bleConnected = bleSession.connected;
  const connected = wifiConnected || bleConnected;

  const activeSummaryTitle = state.ledMatrix?.enabled
    ? `LED Matrix · ${state.ledMatrix.category === 'eyes' ? `Eyes (${state.ledMatrix.eyeExpression})` : state.ledMatrix.matrixEffect}`
    : state.autoBelang?.enabled
      ? `Mode Belang Otomatis (${state.autoBelang.colorCount} Warna · ${state.autoBelang.stripeCount} Belang)`
      : state.combinationEnabled
        ? `Kombinasi Multi-Mode (L:${state.combo.leftModes.length} · R:${state.combo.rightModes.length})`
        : state.solidStayActive
          ? `Warna Statis (${state.solidColor})`
          : `${activeMode?.code || 'Mode 001'} · ${activeMode?.name || 'Aurora Dual'}`;

  const activeSummarySub = state.manualSideColors?.enabled
    ? `Custom Warna L/R Aktif (${state.manualSideColors.leftColors[0]} / ${state.manualSideColors.syncSides ? state.manualSideColors.leftColors[0] : state.manualSideColors.rightColors[0]})`
    : state.soundReactive?.enabled
      ? `Mode Suara Aktif (${state.soundReactive.style})`
      : activeMode?.description || 'Siap mengontrol modul RGB & LED Matrix.';

  const primaryShortcuts: {
    tab: NavTab;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    tone: string;
  }[] = [
    { tab: 'rgb', label: 'RGB Controller', subtitle: `${allModes.length} mode · AUTO & manual`, icon: Palette, tone: 'cyan' },
    { tab: 'belang', label: 'Mode Belang', subtitle: 'Kombinasi warna kiri / kanan', icon: Layers, tone: 'violet' },
    { tab: 'matrix', label: 'LED Matrix', subtitle: 'Digital eyes · teks · efek', icon: Grid, tone: 'blue' },
    { tab: 'white', label: 'White Full', subtitle: 'Running · strobo · matrix', icon: Sun, tone: 'cyan' },
    { tab: 'sinyal', label: 'Sinyal & Rem', subtitle: 'Sein · hazard · rem · mundur', icon: Sparkles, tone: 'red' },
    ...(role === 'admin'
      ? [{ tab: 'admin' as NavTab, label: 'Admin Studio', subtitle: 'Preset · animasi · perangkat', icon: Shield, tone: 'violet' }]
      : [{ tab: 'connect' as NavTab, label: 'Koneksi Modul', subtitle: 'Wi-Fi · Bluetooth · QR', icon: Wifi, tone: 'blue' }]),
  ];

  const utilityShortcuts: {
    tab: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { tab: 'music', label: 'Musik', icon: Music },
    { tab: 'schedule', label: 'Jadwal & PIN', icon: Clock },
    { tab: 'led', label: 'LED Setup', icon: Sliders },
    ...(role === 'customer' ? [] : [{ tab: 'connect' as NavTab, label: 'Koneksi', icon: Radio }]),
  ];

  return (
    <div className="space-y-4 pb-3">
      <section aria-label="RNS Cyber Automotive" className="relative overflow-hidden !p-4 sm:!p-5">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <AppBrandLogo
              logoPreset={state.customization.logoPreset}
              customLogoUrl={state.customization.customLogoUrl}
              accentHex={accentHex}
              className="h-12 w-12 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.28em] text-cyan-300">Cyber Automotive</p>
              <h2 className="truncate font-display text-xl font-extrabold tracking-tight text-white">
                {state.customization.appName || 'RNS Controller'}
              </h2>
              <p className="truncate text-xs text-slate-400">{activeProfile?.name || state.device.boardName}</p>
            </div>
          </div>
          <button type="button" onClick={onTriggerWelcome} className="shrink-0 rounded-xl border border-cyan-300/25 bg-cyan-300/10 px-3 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-300/15">
            Welcome
          </button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#050b15]/80 px-4 pb-4 pt-3">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[.22em] text-slate-400">RNS Lighting System</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_9px_#42e8ff]" /> READY</span>
          </div>
          <div className="relative mx-auto mt-2 flex h-32 max-w-md items-center justify-center">
            <div className="absolute bottom-4 h-5 w-4/5 rounded-[50%] bg-cyan-400/10 blur-xl" />
            <svg viewBox="0 0 520 150" className="relative h-full w-full" role="img" aria-label="Ilustrasi abstrak lampu belakang mobil dengan cahaya neon">
              <defs>
                <linearGradient id="rns-car-body" x1="0" x2="1"><stop offset="0" stopColor="#18263c"/><stop offset=".5" stopColor="#31445d"/><stop offset="1" stopColor="#18263c"/></linearGradient>
                <linearGradient id="rns-tail" x1="0" x2="1"><stop offset="0" stopColor="#ff315f"/><stop offset=".5" stopColor="#ff7a9a"/><stop offset="1" stopColor="#ff315f"/></linearGradient>
                <filter id="rns-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <path d="M72 103 Q98 91 132 82 L174 42 Q260 21 346 42 L388 82 Q423 91 448 103 L462 121 Q260 143 58 121 Z" fill="url(#rns-car-body)" stroke="#6c91b5" strokeOpacity=".5" strokeWidth="2"/>
              <path d="M176 47 Q260 31 344 47 L375 80 L145 80 Z" fill="#071321" stroke="#5b7898" strokeOpacity=".6" strokeWidth="2"/>
              <path d="M91 101 Q139 88 188 91 L176 108 Q130 111 87 116 Z" fill="url(#rns-tail)" filter="url(#rns-glow)"/>
              <path d="M429 101 Q381 88 332 91 L344 108 Q390 111 433 116 Z" fill="url(#rns-tail)" filter="url(#rns-glow)"/>
              <path d="M195 99 Q260 106 325 99" fill="none" stroke="#42e8ff" strokeWidth="2" strokeLinecap="round" opacity=".9"/>
              <path d="M210 119 Q260 124 310 119" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" opacity=".8"/>
              <path d="M55 129 Q260 145 465 129" fill="none" stroke="#42e8ff" strokeOpacity=".5" strokeWidth="1.5"/>
            </svg>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">
            <span className="h-px w-8 bg-cyan-400/40" /> Illuminate Your Style <span className="h-px w-8 bg-cyan-400/40" />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={onOpenDeviceManager} className={`flex min-w-0 items-center gap-2 rounded-xl border px-3 py-3 text-left transition-colors ${connected ? 'border-emerald-400/30 bg-emerald-400/10' : 'border-white/10 bg-white/[.03] hover:border-cyan-300/40'}`}>
            {bleConnected ? <BluetoothConnected className="h-4 w-4 shrink-0 text-emerald-300" /> : <Bluetooth className="h-4 w-4 shrink-0 text-cyan-300" />}
            <span className="min-w-0">
              <span className="block text-[10px] text-slate-400">Koneksi perangkat</span>
              <span className="block truncate text-xs font-bold text-slate-100">{bleConnected ? `BLE · ${bleSession.deviceName}` : wifiConnected ? `Wi-Fi · ${state.device.ipAddress}` : 'Mode simulasi'}</span>
            </span>
          </button>
          <button type="button" onClick={onOpenBarcodeScanner} className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-3 py-3 text-left hover:border-cyan-300/40">
            <ScanBarcode className="h-4 w-4 shrink-0 text-cyan-300" />
            <span className="min-w-0"><span className="block text-[10px] text-slate-400">Tambah perangkat</span><span className="block truncate text-xs font-bold text-slate-100">Scan QR / Barcode</span></span>
          </button>
        </div>
      </section>

      <section className="!p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200"><Cpu className="h-5 w-5" /></span>
            <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Mode aktif sekarang</p><p className="truncate text-sm font-bold text-white">{activeSummaryTitle}</p><p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">{activeSummarySub}</p></div>
          </div>
          <button type="button" onClick={() => onOpenTab(state.ledMatrix?.enabled ? 'matrix' : state.combinationEnabled || state.autoBelang?.enabled ? 'belang' : 'rgb')} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-2 text-xs font-extrabold text-slate-950">Ubah <ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: 'BOARD / IC', value: state.led.chipset },
            { label: 'TOTAL LED', value: `${state.led.leftCount + state.led.rightCount} px` },
            { label: 'SPEED', value: `${state.speed}%` },
            { label: 'BRIGHTNESS', value: `${state.brightness}%` },
          ].map((item) => <div key={item.label} className="rounded-xl border border-white/[.07] bg-[#050b15]/75 px-3 py-2.5"><p className="text-[9px] font-bold tracking-[.16em] text-slate-500">{item.label}</p><p className="mt-1 truncate font-mono text-sm font-bold text-cyan-200">{item.value}</p></div>)}
        </div>
      </section>

      <section className="!p-4">
        <div className="mb-3 flex items-center justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-cyan-300">Control Center</p><h3 className="font-display text-base font-extrabold text-white">Pilih Fitur RNS</h3></div>
          <Zap className="h-5 w-5 text-cyan-300" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {primaryShortcuts.map((item) => {
            const Icon = item.icon;
            const tone = item.tone === 'red' ? 'text-rose-300 bg-rose-400/10 border-rose-300/20' : item.tone === 'violet' ? 'text-violet-300 bg-violet-400/10 border-violet-300/20' : item.tone === 'blue' ? 'text-blue-300 bg-blue-400/10 border-blue-300/20' : 'text-cyan-200 bg-cyan-300/10 border-cyan-300/20';
            return <button key={item.tab} type="button" onClick={() => onOpenTab(item.tab)} className="group flex min-h-[82px] items-center gap-3 rounded-2xl border border-white/[.08] bg-[#08111f]/85 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-300/40 hover:shadow-[0_8px_24px_rgba(34,211,238,.08)]">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone}`}><Icon className="h-[18px] w-[18px]" /></span>
              <span className="min-w-0"><span className="block truncate text-xs font-extrabold text-slate-100">{item.label}</span><span className="mt-1 block text-[10px] leading-4 text-slate-400">{item.subtitle}</span></span>
            </button>;
          })}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {utilityShortcuts.map((item) => {
            const Icon = item.icon;
            return <button key={item.tab} type="button" onClick={() => onOpenTab(item.tab)} className="flex min-h-[45px] items-center justify-center gap-1.5 rounded-xl border border-white/[.08] bg-white/[.025] px-2 text-[10px] font-semibold text-slate-300 hover:border-cyan-300/35 hover:text-cyan-100"><Icon className="h-3.5 w-3.5 shrink-0 text-cyan-300" /><span className="truncate">{item.label}</span></button>;
          })}
        </div>
      </section>
    </div>
  );
};
