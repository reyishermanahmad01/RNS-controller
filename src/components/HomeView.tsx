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
  const activeProfile =
    state.adminControllers.profiles.find(
      (p) => p.id === state.adminControllers.activeProfileId
    ) || state.adminControllers.profiles[0];

  const wifiConnected = state.device.connectionStatus === 'connected';
  const bleConnected = bleSession.connected;

  const activeSummaryTitle = state.ledMatrix?.enabled
    ? `LED Matrix · ${
        state.ledMatrix.category === 'eyes'
          ? `Eyes (${state.ledMatrix.eyeExpression})`
          : state.ledMatrix.matrixEffect
      }`
    : state.autoBelang?.enabled
      ? `Mode Belang Otomatis (${state.autoBelang.colorCount} Warna · ${state.autoBelang.stripeCount} Belang)`
      : state.combinationEnabled
        ? `Kombinasi Multi-Mode (L:${state.combo.leftModes.length} · R:${state.combo.rightModes.length})`
        : state.solidStayActive
          ? `Warna Statis (${state.solidColor})`
          : `${activeMode?.code || 'Mode 001'} · ${activeMode?.name || 'Aurora Dual'}`;

  const activeSummarySub = state.manualSideColors?.enabled
    ? `Custom Warna L/R Aktif (${state.manualSideColors.leftColors[0]} / ${
        state.manualSideColors.syncSides
          ? state.manualSideColors.leftColors[0]
          : state.manualSideColors.rightColors[0]
      })`
    : state.soundReactive?.enabled
      ? `Mode Suara Aktif (${state.soundReactive.style})`
      : activeMode?.description || 'Siap mengontrol modul RGB & LED Matrix.';

  const primaryShortcuts: {
    tab: NavTab;
    label: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      tab: 'rgb',
      label: 'RGB Controller',
      subtitle: `${allModes.length} mode, warna & speed`,
      icon: Palette,
    },
    {
      tab: 'belang',
      label: 'Mode Belang',
      subtitle: 'Kombinasi & warna L/R',
      icon: Layers,
    },
    {
      tab: 'matrix',
      label: 'LED Matrix',
      subtitle: 'Digital Eyes & teks',
      icon: Grid,
    },
    {
      tab: 'white',
      label: 'White Full',
      subtitle: 'Running, Strobo & Matrix',
      icon: Sun,
    },
    {
      tab: 'sinyal',
      label: 'Sinyal',
      subtitle: 'Sein, Hazard, Rem, Mundur',
      icon: Sparkles,
    },
    ...(role === 'admin'
      ? [
          {
            tab: 'admin' as NavTab,
            label: 'Admin Studio',
            subtitle: 'Tema, OTA, preset & animasi',
            icon: Shield,
          },
        ]
      : [
          {
            tab: 'connect' as NavTab,
            label: 'Koneksi Modul',
            subtitle: 'Wi-Fi, Bluetooth & barcode',
            icon: Wifi,
          },
        ]),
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
    <div className="space-y-4">
      {/* 1. Identitas RNS & Status Koneksi Controller */}
      <section
        aria-label="Identitas dan Status Koneksi RNS"
        className="rounded-2xl bg-[#111622] border border-white/[0.08] p-4 space-y-3.5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppBrandLogo
              logoPreset={state.customization.logoPreset}
              customLogoUrl={state.customization.customLogoUrl}
              accentHex={accentHex}
              className="w-11 h-11 shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-100 tracking-tight truncate">
                {state.customization.appName || 'RNS Controller'}
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {activeProfile?.name || state.device.boardName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onTriggerWelcome}
            className="px-3 py-2 rounded-xl bg-[#171F2E] border border-white/[0.08] text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap min-h-[40px]"
          >
            Welcome
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={onOpenDeviceManager}
            className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left min-h-[44px] transition-colors ${
              bleConnected || wifiConnected
                ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-200'
                : 'bg-[#0B0F17] border-white/[0.08] text-slate-200 hover:border-cyan-400/40'
            }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              {bleConnected ? (
                <BluetoothConnected className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Bluetooth className="w-4 h-4 text-cyan-400 shrink-0" />
              )}
              <span className="text-xs font-medium truncate">
                {bleConnected
                  ? `BLE: ${bleSession.deviceName}`
                  : wifiConnected
                    ? `Wi-Fi: ${state.device.ipAddress}`
                    : 'Mode Simulasi · Hubungkan Modul'}
              </span>
            </span>
            <span className="text-[11px] font-semibold text-cyan-400 shrink-0">Atur</span>
          </button>

          <button
            type="button"
            onClick={onOpenBarcodeScanner}
            className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-slate-200 hover:border-cyan-400/40 min-h-[44px] transition-colors"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <ScanBarcode className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-xs font-medium truncate">Scan Barcode / QR Modul</span>
            </span>
            <span className="text-[11px] font-semibold text-cyan-400 shrink-0">Kamera</span>
          </button>
        </div>
      </section>

      {/* Visual utama RNS: siluet belakang mobil dan lampu neon */}
      <section
        aria-label="Visual RNS Automotive Lighting"
        className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#080D17] px-4 pt-3 pb-2"
        style={{ backgroundImage: 'radial-gradient(ellipse at 50% 75%, rgba(8,145,178,0.16), transparent 62%)' }}
      >
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.24em] text-cyan-300">RNS AUTOMOTIVE</div>
            <div className="mt-0.5 text-xs font-semibold text-slate-100">REAR LIGHT CONTROL</div>
          </div>
          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-cyan-200">
            NEON SERIES
          </span>
        </div>
        <svg viewBox="0 0 640 220" role="img" aria-label="Siluet bagian belakang mobil dengan lampu LED biru neon dan aksen merah" className="relative z-10 mt-1 h-auto w-full">
          <defs>
            <linearGradient id="rns-car-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#26364B" stopOpacity="0.92" />
              <stop offset="1" stopColor="#080D17" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="rns-lamp-blue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#0E7490" />
              <stop offset="0.48" stopColor="#67E8F9" />
              <stop offset="1" stopColor="#0891B2" />
            </linearGradient>
            <filter id="rns-neon-glow" x="-50%" y="-100%" width="200%" height="300%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path d="M116 160 L135 105 Q143 83 180 73 L238 48 Q320 26 402 48 L460 73 Q497 83 505 105 L524 160 Q527 174 511 180 L129 180 Q113 174 116 160Z" fill="url(#rns-car-body)" stroke="#3B526B" strokeWidth="2" />
          <path d="M206 72 Q320 39 434 72 L464 104 L176 104Z" fill="#0B1727" stroke="#29445D" strokeWidth="2" />
          <path d="M320 48 L320 103" stroke="#29445D" strokeWidth="2" />
          <path d="M145 119 Q190 106 255 119 L270 143 Q207 137 145 151Z" fill="#07111D" stroke="#164E63" strokeWidth="2" />
          <path d="M495 119 Q450 106 385 119 L370 143 Q433 137 495 151Z" fill="#07111D" stroke="#164E63" strokeWidth="2" />
          <path d="M151 126 Q197 115 251 127 L260 139 Q205 133 151 146Z" fill="none" stroke="url(#rns-lamp-blue)" strokeWidth="7" strokeLinecap="round" filter="url(#rns-neon-glow)" />
          <path d="M489 126 Q443 115 389 127 L380 139 Q435 133 489 146Z" fill="none" stroke="url(#rns-lamp-blue)" strokeWidth="7" strokeLinecap="round" filter="url(#rns-neon-glow)" />
          <path d="M153 132 Q195 124 245 132" fill="none" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M487 132 Q445 124 395 132" fill="none" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M286 151 L354 151 L365 165 L275 165Z" fill="#111C2A" stroke="#38536C" strokeWidth="1.5" />
          <text x="320" y="161" textAnchor="middle" fill="#67E8F9" fontSize="10" fontWeight="700" letterSpacing="3">RNS</text>
          <path d="M130 188 Q320 205 510 188" fill="none" stroke="#0891B2" strokeOpacity="0.55" strokeWidth="2" />
        </svg>
        <div className="relative z-10 flex items-center justify-center gap-2 pb-1 text-[9px] tracking-[0.18em] text-slate-500">
          <span className="h-px w-7 bg-cyan-500/40" />
          SMART LED • RGB • CUSTOM ANIMATION
          <span className="h-px w-7 bg-cyan-500/40" />
        </div>
      </section>

      {/* 2. Informasi Perangkat & Ringkasan Mode Aktif */}
      <section
        aria-label="Informasi Perangkat dan Mode Aktif"
        className="rounded-2xl bg-[#111622] border border-white/[0.08] p-4 space-y-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] text-slate-400">Mode Aktif Saat Ini</div>
              <div className="text-sm font-semibold text-slate-100 truncate">
                {activeSummaryTitle}
              </div>
              <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{activeSummarySub}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenTab(
                state.ledMatrix?.enabled
                  ? 'matrix'
                  : state.combinationEnabled || state.autoBelang?.enabled
                    ? 'belang'
                    : 'rgb'
              )
            }
            className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-semibold hover:bg-cyan-400 min-h-[36px] shrink-0"
          >
            Ubah
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/[0.06] text-xs">
          <div className="rounded-xl bg-[#0B0F17] px-3 py-2">
            <div className="text-[10px] text-slate-400">Board / IC</div>
            <div className="font-mono font-semibold text-slate-100 truncate">
              {state.led.chipset}
            </div>
          </div>
          <div className="rounded-xl bg-[#0B0F17] px-3 py-2">
            <div className="text-[10px] text-slate-400">Total LED</div>
            <div className="font-mono font-semibold text-slate-100 tabular-nums">
              {state.led.leftCount + state.led.rightCount} px
            </div>
          </div>
          <div className="rounded-xl bg-[#0B0F17] px-3 py-2">
            <div className="text-[10px] text-slate-400">Kecepatan</div>
            <div className="font-mono font-semibold text-cyan-300 tabular-nums">
              {state.speed}%
            </div>
          </div>
          <div className="rounded-xl bg-[#0B0F17] px-3 py-2">
            <div className="text-[10px] text-slate-400">Kecerahan</div>
            <div className="font-mono font-semibold text-cyan-300 tabular-nums">
              {state.brightness}%
            </div>
          </div>
        </div>
      </section>

      {/* 3. Akses Cepat Menu Utama */}
      <section aria-label="Menu Utama Aplikasi" className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="font-display text-sm font-semibold text-slate-100">Akses Cepat Menu</h3>
          <span className="text-[11px] text-slate-400">Pilih halaman kontrol</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {primaryShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onOpenTab(item.tab)}
                className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#111622] border border-white/[0.08] hover:border-cyan-400/50 text-left min-h-[64px] transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-[#171F2E] text-cyan-400 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-100 truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Shortcut Utilitas Tambahan */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {utilityShortcuts.map((u) => {
            const Icon = u.icon;
            return (
              <button
                key={u.tab}
                type="button"
                onClick={() => onOpenTab(u.tab)}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl bg-[#111622] border border-white/[0.08] hover:border-cyan-400/40 text-xs font-medium text-slate-200 min-h-[44px] transition-colors"
              >
                <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{u.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
