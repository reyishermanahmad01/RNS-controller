import React from 'react';
import {
  Bluetooth, BluetoothConnected, CalendarDays, Clock, Cpu, Grid3X3,
  Layers3, Music2, Palette, Radio, ScanLine, Settings2, Shield,
  SlidersHorizontal, Sparkles, Sun, Wifi, Zap, ChevronRight,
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
  state, allModes, role, bleSession, accentHex,
  onOpenTab, onOpenDeviceManager, onOpenBarcodeScanner, onTriggerWelcome,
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

  const primaryShortcuts: { tab: NavTab; label: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { tab: 'rgb', label: 'RGB Controller', subtitle: `${allModes.length} mode · warna · speed`, icon: Palette },
    { tab: 'belang', label: 'Mode Belang', subtitle: 'Kombinasi warna kiri / kanan', icon: Layers3 },
    { tab: 'matrix', label: 'LED Matrix', subtitle: 'Digital eyes · teks · animasi', icon: Grid3X3 },
    { tab: 'white', label: 'White Full', subtitle: 'Running · strobo · matrix', icon: Sun },
    { tab: 'sinyal', label: 'Sinyal & Rem', subtitle: 'Sein · hazard · mundur', icon: Zap },
    ...(role === 'admin'
      ? [{ tab: 'admin' as NavTab, label: 'Admin Studio', subtitle: 'Animasi · preset · sistem', icon: Shield }]
      : [{ tab: 'connect' as NavTab, label: 'Koneksi Modul', subtitle: 'Wi-Fi · Bluetooth · scan', icon: Wifi }]),
  ];
  const utilityShortcuts: { tab: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { tab: 'music', label: 'Musik', icon: Music2 },
    { tab: 'schedule', label: 'Jadwal', icon: CalendarDays },
    { tab: 'led', label: 'LED Setup', icon: SlidersHorizontal },
    ...(role === 'customer' ? [] : [{ tab: 'connect' as NavTab, label: 'Koneksi', icon: Radio }]),
  ];

  return (
    <div className="rns-home space-y-4">
      <section className="rns-hero relative overflow-hidden rounded-[28px] border border-cyan-300/20 p-4 sm:p-5">
        <div className="absolute inset-0 rns-hero-grid pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppBrandLogo logoPreset={state.customization.logoPreset} customLogoUrl={state.customization.customLogoUrl} accentHex={accentHex} className="w-12 h-12 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] tracking-[.28em] uppercase text-cyan-300 font-bold">Smart Light Control</div>
              <h2 className="text-2xl font-black italic tracking-wider text-white truncate">{state.customization.appName || 'RNS'}</h2>
              <p className="text-[11px] text-slate-400 truncate">{activeProfile?.name || state.device.boardName}</p>
            </div>
          </div>
          <button type="button" onClick={onTriggerWelcome} className="rns-glass-button px-3 py-2 rounded-xl text-xs font-semibold text-cyan-200">Welcome FX</button>
        </div>

        <div className="relative z-10 mt-3 rounded-2xl bg-black/30 border border-white/10 px-3 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${connected ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]' : 'bg-amber-400'}`} />
            <div className="min-w-0">
              <div className="text-xs font-bold text-white">{connected ? 'Modul Terhubung' : 'Mode Simulasi'}</div>
              <div className="text-[10px] text-slate-400 truncate">{bleConnected ? `Bluetooth · ${bleSession.deviceName}` : wifiConnected ? `Wi-Fi · ${state.device.ipAddress}` : 'Hubungkan Wemos / modul RNS'}</div>
            </div>
          </div>
          <button type="button" onClick={onOpenDeviceManager} className="text-xs font-bold text-cyan-300 shrink-0">Atur <ChevronRight className="inline w-3 h-3" /></button>
        </div>

        <div className="relative z-10 py-2 sm:py-3">
          <svg viewBox="0 0 640 220" role="img" aria-label="Ilustrasi belakang mobil sport dengan lampu RNS" className="w-full h-auto drop-shadow-[0_0_22px_rgba(0,180,255,.25)]">
            <defs>
              <linearGradient id="rnsCarBody" x1="0" x2="1"><stop offset="0" stopColor="#101827"/><stop offset=".5" stopColor="#35445b"/><stop offset="1" stopColor="#101827"/></linearGradient>
              <linearGradient id="rnsTail" x1="0" x2="1"><stop offset="0" stopColor="#ff294d"/><stop offset=".5" stopColor="#ff6b8a"/><stop offset="1" stopColor="#ff294d"/></linearGradient>
              <filter id="rnsGlow"><feGaussianBlur stdDeviation="7"/></filter>
            </defs>
            <path d="M70 150 Q105 105 190 91 L245 48 Q320 25 395 48 L450 91 Q535 105 570 150 L550 177 Q320 204 90 177Z" fill="url(#rnsCarBody)" stroke="#54708f" strokeWidth="2"/>
            <path d="M225 88 L260 55 Q320 39 380 55 L415 88Z" fill="#07101d" stroke="#45627f" strokeWidth="2"/>
            <path d="M105 139 Q155 119 220 124 L205 151 Q150 158 105 151Z" fill="#ff1744" opacity=".55" filter="url(#rnsGlow)"/>
            <path d="M535 139 Q485 119 420 124 L435 151 Q490 158 535 151Z" fill="#ff1744" opacity=".55" filter="url(#rnsGlow)"/>
            <path d="M110 137 Q155 122 216 128 L202 148 Q150 153 110 146Z" fill="none" stroke="url(#rnsTail)" strokeWidth="8" strokeLinecap="round"/>
            <path d="M530 137 Q485 122 424 128 L438 148 Q490 153 530 146Z" fill="none" stroke="url(#rnsTail)" strokeWidth="8" strokeLinecap="round"/>
            <path d="M250 166 Q320 178 390 166" stroke="#18cfff" strokeWidth="2" opacity=".7" fill="none"/>
            <path d="M75 184 Q320 214 565 184" stroke="#08bdf5" strokeWidth="2" opacity=".35" fill="none"/>
            <text x="320" y="145" textAnchor="middle" fill="#e8f8ff" fontSize="27" fontWeight="900" letterSpacing="9">RNS</text>
          </svg>
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="rns-stat"><span>MODE AKTIF</span><strong className="truncate">{activeMode?.code || 'RNS'}</strong></div>
          <div className="rns-stat"><span>TOTAL LED</span><strong>{state.led.leftCount + state.led.rightCount} px</strong></div>
          <div className="rns-stat"><span>SPEED</span><strong>{state.speed}%</strong></div>
          <div className="rns-stat"><span>BRIGHTNESS</span><strong>{state.brightness}%</strong></div>
        </div>
        <div className="relative z-10 mt-3 flex items-center justify-between gap-3">
          <div className="min-w-0"><div className="text-xs font-bold text-white truncate">{activeSummaryTitle}</div><p className="text-[10px] text-slate-400 truncate">{activeSummarySub}</p></div>
          <button type="button" onClick={() => onOpenTab(state.ledMatrix?.enabled ? 'matrix' : state.combinationEnabled || state.autoBelang?.enabled ? 'belang' : 'rgb')} className="rns-primary-button rounded-xl px-4 py-2 text-xs font-bold shrink-0">KONTROL</button>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between px-1"><div><div className="text-[10px] uppercase tracking-[.24em] text-cyan-400 font-bold">Control Center</div><h3 className="text-base font-extrabold text-white">Pilih Fitur RNS</h3></div><span className="text-[10px] text-slate-500">{primaryShortcuts.length} MENU</span></div>
        <div className="grid grid-cols-2 gap-2.5">
          {primaryShortcuts.map((item, index) => {
            const Icon = item.icon;
            return <button key={item.tab} type="button" onClick={() => onOpenTab(item.tab)} className="rns-feature-card group text-left rounded-2xl p-3 min-h-[92px]">
              <div className="flex items-center justify-between"><span className="rns-feature-icon"><Icon className="w-5 h-5"/></span><span className="text-[10px] text-slate-600 font-mono">0{index + 1}</span></div>
              <div className="mt-2 text-xs font-extrabold text-white">{item.label}</div><div className="text-[10px] text-slate-400 mt-0.5">{item.subtitle}</div>
            </button>;
          })}
        </div>
      </section>

      <section className="rns-utility-panel rounded-2xl p-3">
        <div className="flex items-center justify-between mb-2"><h3 className="text-xs font-bold text-white">Akses Cepat</h3><span className="text-[10px] text-slate-500">UTILITY</span></div>
        <div className="grid grid-cols-4 gap-2">
          {utilityShortcuts.map((item) => { const Icon = item.icon; return <button key={item.tab} type="button" onClick={() => onOpenTab(item.tab)} className="rns-utility-button"><Icon className="w-5 h-5 text-cyan-300"/><span>{item.label}</span></button>; })}
          <button type="button" onClick={onOpenBarcodeScanner} className="rns-utility-button"><ScanLine className="w-5 h-5 text-cyan-300"/><span>Scan QR</span></button>
          {role === 'admin' && <button type="button" onClick={() => onOpenTab('admin')} className="rns-utility-button"><Settings2 className="w-5 h-5 text-cyan-300"/><span>Pengaturan</span></button>}
        </div>
      </section>
    </div>
  );
};
