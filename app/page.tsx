"use client";

import React, { useState } from "react";
import {
  Plus,
  Scale,
  Calculator,
  Check,
  History,
  Gear,
  Globe,
  ChevronRight,
  ChevronDown,
  ChevronsUpDown,
  Help,
  CreditCard,
  Grid,
  Logout,
  UsersCheck,
  ShieldCheck,
  Sources,
  Sparkles,
  Info,
  Camera,
  AlertTriangle,
  Lock,
  Paperclip,
  Send,
  Close,
  FileDoc,
  Book,
  ExternalLink,
  Search,
  User,
  BarChart,
  Download,
} from "./icons";

type Consultant = "pajak" | "akuntan";
type DrawerKey = "uuHpp" | "pasal17";
type SettingsTab = "umum" | "akun" | "langganan" | "tagihan" | "penggunaan";

const SOURCES: Record<
  DrawerKey,
  {
    badge: string;
    title: string;
    subtitle: string;
    meta: string;
    paras: { h: string; text: string }[];
    official: string;
  }
> = {
  uuHpp: {
    badge: "UU",
    title: "UU No. 7 Tahun 2021 (HPP)",
    subtitle: "Undang-Undang Harmonisasi Peraturan Perpajakan",
    meta: "Bab III · Pajak Penghasilan · Perubahan Pasal 17",
    paras: [
      {
        h: "Pasal 17 ayat (1) huruf b",
        text: "Wajib Pajak badan dalam negeri dan bentuk usaha tetap dikenai tarif sebesar 22% (dua puluh dua persen) yang mulai berlaku pada Tahun Pajak 2022.",
      },
      {
        h: "Konteks perubahan",
        text: "Ketentuan ini menetapkan tarif tunggal Pajak Penghasilan badan sebesar 22% dan membatalkan rencana penurunan tarif menjadi 20% yang sebelumnya dijadwalkan, sebagaimana diatur dalam Undang-Undang Harmonisasi Peraturan Perpajakan.",
      },
      {
        h: "Mulai berlaku",
        text: "Tarif sebesar 22% berlaku untuk Tahun Pajak 2022 dan tahun-tahun pajak berikutnya hingga ada ketentuan yang mengubahnya.",
      },
    ],
    official: "Diundangkan 29 Oktober 2021 · LN No. 246 Tahun 2021",
  },
  pasal17: {
    badge: "Psl",
    title: "Pasal 17 UU PPh",
    subtitle: "UU No. 36 Tahun 2008 j.o. UU No. 7 Tahun 2021",
    meta: "Tarif Pajak Penghasilan · Wajib Pajak Badan",
    paras: [
      {
        h: "Pasal 17 ayat (2b)",
        text: "Wajib Pajak badan dalam negeri yang berbentuk Perseroan Terbuka dengan jumlah keseluruhan saham yang disetor diperdagangkan pada bursa efek di Indonesia paling sedikit 40% (empat puluh persen) dan memenuhi persyaratan tertentu memperoleh tarif 3% (tiga persen) lebih rendah dari tarif sebagaimana dimaksud pada ayat (1) huruf b.",
      },
      {
        h: "Implikasi tarif efektif",
        text: "Dengan tarif umum sebesar 22%, Perseroan Terbuka yang memenuhi seluruh persyaratan tersebut dikenai tarif efektif sebesar 19% (sembilan belas persen).",
      },
      {
        h: "Persyaratan tertentu",
        text: "Persyaratan mencakup antara lain jumlah pemegang saham, periode kepemilikan dalam satu tahun pajak, serta ketentuan lain yang diatur lebih lanjut dalam Peraturan Pemerintah pelaksana.",
      },
    ],
    official: "Sumber: JDIH Kementerian Keuangan",
  },
};

const SESSIONS_TODAY = [
  { id: "s1", title: "Tarif PPh Badan & cek faktur" },
  { id: "s2", title: "Kredit pajak masukan PPN" },
];
const SESSIONS_WEEK = [
  { id: "s3", title: "PPh 21 karyawan ekspatriat" },
  { id: "s4", title: "Penyusutan aset tetap (fiskal)" },
  { id: "s5", title: "PPN jasa digital luar negeri" },
  { id: "s6", title: "SPT Tahunan Badan 2024" },
];

const mono = "'JetBrains Mono', monospace";

export default function Page() {
  const showSnippet = true; // citationStyle = 'kartu'
  const showKbBanner = true;

  const [consultant, setConsultant] = useState<Consultant>("pajak");
  const [activeSession, setActiveSession] = useState<string | null>("s1");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerKey, setDrawerKey] = useState<DrawerKey>("uuHpp");
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>("umum");

  const isPajak = consultant === "pajak";
  const accent = "#ff5001";
  const src = SOURCES[drawerKey];

  const openDrawer = (key: DrawerKey) => {
    setDrawerKey(key);
    setDrawerOpen(true);
  };

  const headerName = isPajak ? "Konsultan Pajak AI" : "Konsultan Akuntan AI";
  const headerSpecialty = isPajak
    ? "Perpajakan · PPh, PPN, faktur, kepatuhan"
    : "Akuntansi · PSAK, jurnal, laporan keuangan";
  const headerIconColor = isPajak ? "#ff5001" : "#2563eb";
  const headerIconBg = isPajak ? "rgba(255,80,1,0.10)" : "rgba(37,99,235,0.10)";
  const composerPlaceholder = isPajak
    ? "Tanya soal PPh, PPN, faktur pajak, kepatuhan…"
    : "Tanya soal jurnal, PSAK, laporan keuangan…";

  const navStyle = (id: SettingsTab) => ({
    active: settingsTab === id,
    bg: settingsTab === id ? "#fff5ee" : "transparent",
    fg: settingsTab === id ? "#b83800" : "#4a3a2c",
    icon: settingsTab === id ? "#ff5001" : "#9a8d82",
    onClick: () => setSettingsTab(id),
  });

  // ----- reusable inline style helpers -----
  const sectionLabel: React.CSSProperties = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.09em",
    textTransform: "uppercase",
    color: "#9a8d82",
  };

  const HistoryRow = ({ s }: { s: { id: string; title: string } }) => {
    const active = s.id === activeSession;
    return (
      <div
        onClick={() => setActiveSession(s.id)}
        className="h-rowhist"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: "8px 10px",
          borderRadius: 8,
          cursor: "pointer",
          background: active ? "#fff5ee" : "transparent",
          transition: "background .12s",
        }}
      >
        <span
          style={{
            width: 5,
            height: 5,
            borderRadius: 999,
            flex: "none",
            background: active ? "#ff5001" : "#d8cfc6",
          }}
        />
        <span
          style={{
            flex: 1,
            minWidth: 0,
            fontSize: 13,
            fontWeight: active ? 600 : 500,
            color: active ? "#5c1c00" : "#6b7280",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {s.title}
        </span>
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "#ffffff",
      }}
    >
      {/* ============ SIDEBAR ============ */}
      <aside
        style={{
          width: 288,
          flex: "none",
          display: "flex",
          flexDirection: "column",
          background: "#fafafa",
          borderRight: "1px solid #e7e9ee",
        }}
      >
        {/* brand lockup */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "18px 20px 16px",
            borderBottom: "1px solid #eceae6",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nqr-icon.svg"
            alt="NDP"
            style={{ height: 34, width: 34, objectFit: "contain", display: "block" }}
          />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.01em", color: "#5c1c00" }}>
              NDP
            </span>
            <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.04em", color: "#9a8d82" }}>
              Nexus Digital Platform
            </span>
          </div>
        </div>

        <div className="nq-scroll" style={{ flex: 1, overflowY: "auto", padding: "16px 14px 8px" }}>
          {/* new session */}
          <button
            onClick={() => {
              setActiveSession(null);
              setDrawerOpen(false);
            }}
            className="h-newsession"
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              height: 40,
              border: "1px solid #ffc8a3",
              background: "#ffffff",
              color: "#b83800",
              borderRadius: 9,
              fontSize: 13.5,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s",
              boxShadow: "0 1px 1px rgba(0,0,0,0.04)",
            }}
          >
            <Plus size={16} sw={2.2} />
            Sesi tanya-jawab baru
          </button>

          {/* consultant switcher */}
          <div style={{ ...sectionLabel, padding: "20px 6px 9px" }}>Konsultan AI</div>

          <div
            onClick={() => setConsultant("pajak")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "11px 12px",
              borderRadius: 11,
              cursor: "pointer",
              marginBottom: 8,
              background: isPajak ? "#fff5ee" : "#ffffff",
              border: `1px solid ${isPajak ? "#ffc8a3" : "#e7e9ee"}`,
              transition: "all .15s",
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                flex: "none",
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255,80,1,0.10)",
                color: "#ff5001",
              }}
            >
              <Scale size={19} />
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#5c1c00" }}>Konsultan Pajak AI</span>
              <span style={{ fontSize: 11, color: "#9a8d82", fontWeight: 500 }}>
                PPh · PPN · faktur · kepatuhan
              </span>
            </span>
            {isPajak && <Check size={17} sw={2.6} stroke="#ff5001" style={{ flex: "none" }} />}
          </div>

          <div
            onClick={() => setConsultant("akuntan")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "11px 12px",
              borderRadius: 11,
              cursor: "pointer",
              background: !isPajak ? "#fff5ee" : "#ffffff",
              border: `1px solid ${!isPajak ? "#ffc8a3" : "#e7e9ee"}`,
              transition: "all .15s",
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                flex: "none",
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(37,99,235,0.10)",
                color: "#2563eb",
              }}
            >
              <Calculator size={19} />
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#5c1c00" }}>Konsultan Akuntan AI</span>
              <span style={{ fontSize: 11, color: "#9a8d82", fontWeight: 500 }}>PSAK · jurnal · laporan</span>
            </span>
            {!isPajak && <Check size={17} sw={2.6} stroke="#ff5001" style={{ flex: "none" }} />}
          </div>

          {/* history */}
          <div
            style={{
              ...sectionLabel,
              padding: "22px 6px 8px",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <History size={12} />
            Riwayat
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#bcae9f", padding: "4px 8px 3px" }}>
            Hari ini
          </div>
          {SESSIONS_TODAY.map((s) => (
            <HistoryRow key={s.id} s={s} />
          ))}
          <div style={{ fontSize: 11, fontWeight: 600, color: "#bcae9f", padding: "12px 8px 3px" }}>
            7 hari terakhir
          </div>
          {SESSIONS_WEEK.map((s) => (
            <HistoryRow key={s.id} s={s} />
          ))}
        </div>

        {/* user + account menu */}
        <div style={{ position: "relative", zIndex: 60, borderTop: "1px solid #eceae6" }}>
          {menuOpen && (
            <>
              <div
                onClick={() => setMenuOpen(false)}
                style={{ position: "fixed", inset: 0, zIndex: 40 }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  bottom: "calc(100% - 2px)",
                  zIndex: 55,
                  background: "#ffffff",
                  border: "1px solid #e7e9ee",
                  borderRadius: 14,
                  boxShadow: "0 16px 44px -12px rgba(92,28,0,0.26)",
                  padding: 7,
                }}
              >
                <div
                  style={{
                    fontSize: 11.5,
                    color: "#9a8d82",
                    fontWeight: 500,
                    padding: "7px 10px 8px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  rangga.adiputra@nusantaraenergi.co.id
                </div>
                <MenuItem
                  icon={<Gear size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Pengaturan"
                  right={<span style={{ fontSize: 11, color: "#bcae9f", fontFamily: mono }}>⌘ ,</span>}
                  onClick={() => {
                    setSettingsOpen(true);
                    setSettingsTab("umum");
                    setMenuOpen(false);
                  }}
                />
                <MenuItem
                  icon={<Globe size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Bahasa"
                  right={<ChevronRight size={15} stroke="#bcae9f" />}
                  onClick={() => setMenuOpen(false)}
                />
                <MenuItem
                  icon={<Help size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Bantuan"
                  onClick={() => setMenuOpen(false)}
                />
                <div style={{ height: 1, background: "#f2efeb", margin: "5px 8px" }} />
                <MenuItem
                  icon={<CreditCard size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Lihat semua paket"
                  onClick={() => {
                    setSettingsOpen(true);
                    setSettingsTab("langganan");
                    setMenuOpen(false);
                  }}
                />
                <MenuItem
                  icon={<Grid size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Aplikasi & ekstensi"
                  onClick={() => setMenuOpen(false)}
                />
                <div style={{ height: 1, background: "#f2efeb", margin: "5px 8px" }} />
                <MenuItem
                  icon={<Logout size={17} stroke="#6e5d4e" style={{ flex: "none" }} />}
                  label="Keluar"
                  onClick={() => setMenuOpen(false)}
                />
                <div
                  onClick={() => {
                    setSettingsOpen(true);
                    setSettingsTab("langganan");
                    setMenuOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginTop: 6,
                    padding: "9px 10px",
                    background: "#faf8f5",
                    border: "1px solid #f0ebe4",
                    borderRadius: 11,
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      flex: "none",
                      borderRadius: 999,
                      background: accent,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    RA
                  </span>
                  <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#5c1c00",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      Rangga Adiputra
                    </span>
                    <span style={{ fontSize: 11, color: "#9a8d82" }}>Paket Tim</span>
                  </span>
                  <ChevronsUpDown size={16} stroke="#bcae9f" style={{ flex: "none" }} />
                </div>
              </div>
            </>
          )}

          <div
            onClick={() => setMenuOpen((v) => !v)}
            className="h-useraccount"
            style={{
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 11,
              cursor: "pointer",
              transition: "background .15s",
            }}
          >
            <span
              style={{
                width: 36,
                height: 36,
                flex: "none",
                borderRadius: 999,
                background: accent,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              RA
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#5c1c00",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Rangga Adiputra
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "#9a8d82",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Paket Tim · 12 pengguna
              </span>
            </span>
            <ChevronsUpDown size={17} stroke="#9a8d82" style={{ flex: "none" }} />
          </div>
        </div>
      </aside>

      {/* ============ MAIN ============ */}
      <main
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
        }}
      >
        {/* header */}
        <header
          style={{
            height: 66,
            flex: "none",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 24px",
            borderBottom: "1px solid #eceae6",
            background: "#ffffff",
          }}
        >
          <span
            style={{
              width: 40,
              height: 40,
              flex: "none",
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: headerIconBg,
              color: headerIconColor,
            }}
          >
            {isPajak ? <Scale size={22} /> : <Calculator size={22} />}
          </span>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25, minWidth: 0 }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#5c1c00", letterSpacing: "-0.01em" }}>
              {headerName}
            </span>
            <span
              style={{
                fontSize: 12,
                color: "#9a8d82",
                fontWeight: 500,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {headerSpecialty}
            </span>
          </div>
          <div style={{ flex: 1 }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              height: 32,
              padding: "0 12px",
              borderRadius: 999,
              background: "#f3f6f4",
              border: "1px solid #dce8e0",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: "#10b981",
                boxShadow: "0 0 0 3px rgba(16,185,129,0.16)",
              }}
            />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: "#357a5b" }}>
              Basis regulasi terkurasi · diperbarui 12 Jun 2026
            </span>
          </div>
          <button
            title="Eskalasi ke pakar manusia"
            className="h-expert"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 38,
              padding: "0 14px",
              border: "1px solid #e7e9ee",
              background: "#ffffff",
              color: "#5c1c00",
              borderRadius: 9,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s",
            }}
          >
            <UsersCheck size={16} stroke="#ff5001" />
            Pakar manusia
          </button>
        </header>

        {/* thread */}
        <div className="nq-scroll" style={{ flex: 1, overflowY: "auto", background: "#ffffff" }}>
          <div
            style={{
              maxWidth: 768,
              margin: "0 auto",
              padding: "26px 28px 30px",
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {/* kb banner */}
            {showKbBanner && (
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "14px 16px",
                  background: "#fff9f4",
                  border: "1px solid #ffe5d3",
                  borderRadius: 12,
                  alignItems: "flex-start",
                }}
              >
                <ShieldCheck size={20} stroke="#ff5001" style={{ flex: "none", marginTop: 1 }} />
                <span style={{ fontSize: 12.5, lineHeight: 1.5, color: "#7a4a2e" }}>
                  Konsultan Pajak AI menjawab dari{" "}
                  <b style={{ fontWeight: 700, color: "#5c1c00" }}>basis regulasi resmi yang terkurasi</b>.
                  Setiap jawaban menyertakan rujukan ke pasal yang dapat Anda buka dan telusuri sendiri.
                </span>
              </div>
            )}

            {/* ===== EXCHANGE 1 ===== */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  maxWidth: "80%",
                  background: "#fff5ee",
                  border: "1px solid #ffe5d3",
                  borderRadius: "16px 16px 4px 16px",
                  padding: "13px 16px",
                  fontSize: 14,
                  lineHeight: 1.55,
                  color: "#5c1c00",
                }}
              >
                Berapa tarif PPh Badan yang berlaku sekarang dan apa dasar hukumnya?
              </div>
            </div>

            <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
              <AiAvatar />
              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 14.5, lineHeight: 1.62, color: "#3f2a1c" }}>
                  Tarif Pajak Penghasilan (PPh) Badan yang berlaku saat ini adalah{" "}
                  <b style={{ fontWeight: 700, color: "#5c1c00" }}>22% dari Penghasilan Kena Pajak</b>, yang
                  ditetapkan melalui UU HPP yang mengubah ketentuan Pasal 17 UU PPh
                  <CitationPill n={1} onClick={() => openDrawer("uuHpp")} />. Untuk{" "}
                  <b style={{ fontWeight: 700, color: "#5c1c00" }}>Perseroan Terbuka (Tbk)</b> yang memenuhi
                  syarat tertentu, tersedia tarif lebih rendah sebesar{" "}
                  <b style={{ fontWeight: 700, color: "#5c1c00" }}>19%</b>
                  <CitationPill n={2} onClick={() => openDrawer("pasal17")} />.
                </div>

                {/* sources */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#bcae9f",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Sources size={13} />
                    Sumber dirujuk · 2
                  </div>

                  <SourceCard
                    badge="UU"
                    title="UU No. 7 Tahun 2021 (HPP)"
                    snippet="“…Wajib Pajak badan dalam negeri dan bentuk usaha tetap dikenai tarif sebesar 22% yang mulai berlaku pada Tahun Pajak 2022.”"
                    showSnippet={showSnippet}
                    onClick={() => openDrawer("uuHpp")}
                  />
                  <SourceCard
                    badge="Psl"
                    title="Pasal 17 UU PPh"
                    snippet="“…Perseroan Terbuka dengan saham disetor diperdagangkan di bursa paling sedikit 40% memperoleh tarif 3% lebih rendah.”"
                    showSnippet={showSnippet}
                    onClick={() => openDrawer("pasal17")}
                  />
                </div>

                {/* disclaimer */}
                <div
                  style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "flex-start",
                    padding: "10px 13px",
                    background: "#f9f8f6",
                    border: "1px solid #eceae6",
                    borderRadius: 10,
                  }}
                >
                  <Info size={15} stroke="#a89a8c" style={{ flex: "none", marginTop: 1 }} />
                  <span style={{ fontSize: 11.5, lineHeight: 1.5, color: "#8a7d70" }}>
                    Jawaban bersifat <b style={{ fontWeight: 700, color: "#6e5d4e" }}>informasional</b> dan tidak
                    menggantikan nasihat pakar pajak bersertifikat. Verifikasi terhadap naskah resmi sebelum
                    mengambil keputusan.
                  </span>
                </div>

                {/* actions */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 9, alignItems: "center" }}>
                  <button
                    className="h-chip-accent"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      height: 34,
                      padding: "0 13px",
                      borderRadius: 999,
                      border: "1px solid #ffe5d3",
                      background: "#fff9f4",
                      color: "#b83800",
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all .15s",
                    }}
                  >
                    <Sparkles size={14} stroke="#ff5001" />
                    Bagaimana untuk UMKM (PP 55/2022)?
                  </button>
                  <button
                    className="h-chip"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      height: 34,
                      padding: "0 13px",
                      borderRadius: 999,
                      border: "1px solid #e7e9ee",
                      background: "#ffffff",
                      color: "#6e5d4e",
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all .15s",
                    }}
                  >
                    <UsersCheck size={14} />
                    Eskalasi ke pakar
                  </button>
                </div>
              </div>
            </div>

            {/* ===== EXCHANGE 2 ===== */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  maxWidth: "80%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 9,
                }}
              >
                <DocPreview />
                <div
                  style={{
                    background: "#fff5ee",
                    border: "1px solid #ffe5d3",
                    borderRadius: "16px 16px 4px 16px",
                    padding: "12px 16px",
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: "#5c1c00",
                  }}
                >
                  Tolong cek faktur ini sudah benar belum.
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
              <AiAvatar />
              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 14.5, lineHeight: 1.62, color: "#3f2a1c" }}>
                  Berikut hasil{" "}
                  <b style={{ fontWeight: 700, color: "#5c1c00" }}>pemeriksaan kelengkapan formal</b> yang
                  bersifat <b style={{ fontWeight: 700, color: "#5c1c00" }}>indikatif</b> atas dokumen yang Anda
                  unggah:
                </div>

                {/* checklist */}
                <div style={{ border: "1px solid #e7e9ee", borderRadius: 13, overflow: "hidden" }}>
                  <div
                    style={{
                      padding: "11px 15px",
                      background: "#f9f8f6",
                      borderBottom: "1px solid #eceae6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#5c1c00" }}>Elemen formal faktur</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#9a8d82" }}>3 lengkap · 2 perlu dicek</span>
                  </div>

                  <CheckRow ok>NPWP pembeli tercantum dan terbaca</CheckRow>
                  <CheckRow ok>
                    Nomor seri faktur sesuai format{" "}
                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: 12,
                        background: "#f3f1ed",
                        padding: "1px 5px",
                        borderRadius: 4,
                        color: "#6e5d4e",
                      }}
                    >
                      010.xxx-xx.xxxxxxxx
                    </span>
                  </CheckRow>
                  <CheckRow ok>Identitas penjual &amp; pembeli lengkap</CheckRow>
                  <CheckRow>
                    Tanggal faktur perlu dicek terhadap <b style={{ fontWeight: 700 }}>masa pajak pelaporan</b> —
                    pastikan masih dalam periode yang sama.
                  </CheckRow>
                  <CheckRow last>
                    Nilai <b style={{ fontWeight: 700 }}>DPP &amp; PPN</b> sebaiknya dicocokkan dengan dokumen
                    transaksi pendukung.
                  </CheckRow>
                </div>

                {/* strong disclaimer */}
                <div
                  style={{
                    display: "flex",
                    gap: 11,
                    alignItems: "flex-start",
                    padding: "13px 15px",
                    background: "#fffbeb",
                    border: "1px solid #fde68a",
                    borderRadius: 12,
                  }}
                >
                  <AlertTriangle size={19} stroke="#b45309" style={{ flex: "none", marginTop: 1 }} />
                  <span style={{ fontSize: 12.5, lineHeight: 1.55, color: "#92590a" }}>
                    Ini adalah{" "}
                    <b style={{ fontWeight: 700, color: "#7a4a08" }}>pemeriksaan kelengkapan formal otomatis</b>,{" "}
                    <b style={{ fontWeight: 700, color: "#7a4a08" }}>bukan validasi resmi</b>. Validitas final —
                    termasuk keabsahan dan kebenaran material faktur — wajib dikonfirmasi oleh pakar pajak
                    bersertifikat.
                  </span>
                </div>

                {/* actions */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 9, alignItems: "center" }}>
                  <button
                    className="h-primary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      height: 38,
                      padding: "0 16px",
                      borderRadius: 9,
                      border: "none",
                      background: "#ff5001",
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "background .15s",
                      boxShadow: "0 1px 2px rgba(255,80,1,0.3)",
                    }}
                  >
                    <UsersCheck size={16} />
                    Eskalasi ke pakar bersertifikat
                  </button>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      height: 34,
                      padding: "0 12px",
                      borderRadius: 999,
                      background: "#f3f1ed",
                    }}
                  >
                    <Lock size={14} stroke="#9a8d82" />
                    <span style={{ fontSize: 11.5, fontWeight: 500, color: "#8a7d70" }}>
                      Dokumen diproses sementara &amp; tidak disimpan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* composer */}
        <div
          style={{
            flex: "none",
            padding: "14px 28px 18px",
            background: "#ffffff",
            borderTop: "1px solid #eceae6",
          }}
        >
          <div style={{ maxWidth: 768, margin: "0 auto" }}>
            <div
              style={{
                border: "1px solid #e2dcd4",
                borderRadius: 16,
                background: "#ffffff",
                padding: 8,
                boxShadow: "0 2px 10px rgba(92,28,0,0.05)",
                transition: "border-color .15s",
              }}
            >
              <textarea
                rows={1}
                placeholder={composerPlaceholder}
                style={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  resize: "none",
                  background: "transparent",
                  fontSize: 14.5,
                  lineHeight: 1.5,
                  color: "#3f2a1c",
                  padding: "8px 10px 4px",
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "2px 4px 0" }}>
                <button title="Lampirkan dokumen" className="h-composerbtn" style={composerBtn}>
                  <Paperclip size={19} />
                </button>
                <button title="Foto dokumen" className="h-composerbtn" style={composerBtn}>
                  <Camera size={19} />
                </button>
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 7, paddingLeft: 4 }}>
                  <ShieldCheck size={13} stroke="#bcae9f" style={{ flex: "none" }} />
                  <span style={{ fontSize: 11, color: "#bcae9f", fontWeight: 500 }}>
                    Lampirkan untuk pemeriksaan kelengkapan · diproses sementara
                  </span>
                </div>
                <button
                  title="Kirim"
                  className="h-primary"
                  style={{
                    width: 38,
                    height: 38,
                    flex: "none",
                    border: "none",
                    background: "#ff5001",
                    color: "#fff",
                    borderRadius: 10,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .15s",
                  }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: 11,
                color: "#bcae9f",
                paddingTop: 9,
                lineHeight: 1.4,
              }}
            >
              Jawaban dapat memuat ketidakakuratan. Untuk keputusan resmi, konsultasikan dengan pakar pajak
              bersertifikat.
            </div>
          </div>
        </div>
      </main>

      {/* ============ SOURCE DRAWER ============ */}
      <div
        style={{
          flex: "none",
          width: drawerOpen ? 472 : 0,
          minWidth: drawerOpen ? 472 : 0,
          overflow: "hidden",
          borderLeft: "1px solid #e7e9ee",
          background: "#ffffff",
          transition:
            "width .28s cubic-bezier(0.4,0,0.2,1), min-width .28s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          className="nq-scroll"
          style={{ width: 472, height: "100vh", overflowY: "auto", display: "flex", flexDirection: "column" }}
        >
          {/* drawer header */}
          <div
            style={{
              position: "sticky",
              top: 0,
              background: "#ffffff",
              borderBottom: "1px solid #eceae6",
              padding: "18px 20px 16px",
              zIndex: 2,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#ff5001",
                }}
              >
                <FileDoc size={14} />
                Teks Sumber Regulasi
              </span>
              <button onClick={() => setDrawerOpen(false)} title="Tutup" className="h-iconbtn" style={iconBtn}>
                <Close size={17} sw={2.2} />
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  flex: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: 36,
                  height: 26,
                  padding: "0 9px",
                  borderRadius: 7,
                  background: "#fff5ee",
                  color: "#b83800",
                  fontSize: 12,
                  fontWeight: 800,
                  border: "1px solid #ffe5d3",
                }}
              >
                {src.badge}
              </span>
              <span style={{ fontSize: 17, fontWeight: 700, color: "#5c1c00", letterSpacing: "-0.01em" }}>
                {src.title}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: "#9a8d82", fontWeight: 500, marginTop: 5 }}>
              {src.subtitle}
            </div>
          </div>

          {/* drawer body */}
          <div style={{ flex: 1, padding: "18px 20px 22px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11,
                fontWeight: 600,
                color: "#bcae9f",
                marginBottom: 16,
                padding: "8px 11px",
                background: "#faf8f5",
                borderRadius: 8,
              }}
            >
              <Book size={13} />
              {src.meta}
            </div>

            {src.paras.map((p, i) => (
              <div key={i} style={{ marginBottom: 18 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#ff5001",
                    letterSpacing: "0.01em",
                    marginBottom: 6,
                  }}
                >
                  {p.h}
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.68, color: "#3f2a1c", textAlign: "justify" }}>
                  {p.text}
                </p>
              </div>
            ))}
          </div>

          {/* drawer footer */}
          <div
            style={{
              position: "sticky",
              bottom: 0,
              background: "#ffffff",
              borderTop: "1px solid #eceae6",
              padding: "14px 20px 16px",
            }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 12 }}>
              <Info size={14} stroke="#a89a8c" style={{ flex: "none", marginTop: 1 }} />
              <span style={{ fontSize: 11, lineHeight: 1.5, color: "#9a8d82" }}>
                Kutipan ditampilkan untuk rujukan. Selalu verifikasi terhadap naskah resmi terbaru.
              </span>
            </div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="h-jdih"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                height: 42,
                border: "1px solid #ffc8a3",
                background: "#fff9f4",
                color: "#b83800",
                borderRadius: 10,
                fontSize: 13.5,
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
                transition: "all .15s",
              }}
            >
              Buka di JDIH / sumber resmi
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* ============ SETTINGS MODAL ============ */}
      {settingsOpen && (
        <SettingsModal
          tab={settingsTab}
          navStyle={navStyle}
          onClose={() => setSettingsOpen(false)}
          onGoTagihan={() => setSettingsTab("tagihan")}
        />
      )}
    </div>
  );
}

/* ---------------- small components ---------------- */

const composerBtn: React.CSSProperties = {
  width: 38,
  height: 38,
  border: "none",
  background: "transparent",
  color: "#9a8d82",
  borderRadius: 9,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all .15s",
};

const iconBtn: React.CSSProperties = {
  width: 32,
  height: 32,
  border: "1px solid #e7e9ee",
  background: "#ffffff",
  color: "#9a8d82",
  borderRadius: 8,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all .15s",
};

function AiAvatar() {
  return (
    <span
      style={{
        width: 34,
        height: 34,
        flex: "none",
        borderRadius: 9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,80,1,0.10)",
        color: "#ff5001",
        marginTop: 2,
      }}
    >
      <Scale size={18} />
    </span>
  );
}

function CitationPill({ n, onClick }: { n: number; onClick: () => void }) {
  return (
    <span
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 17,
        height: 17,
        padding: "0 5px",
        margin: "0 1px",
        borderRadius: 5,
        background: "rgba(255,80,1,0.12)",
        color: "#ff5001",
        fontSize: 11,
        fontWeight: 700,
        cursor: "pointer",
        verticalAlign: 1,
      }}
    >
      {n}
    </span>
  );
}

function SourceCard({
  badge,
  title,
  snippet,
  showSnippet,
  onClick,
}: {
  badge: string;
  title: string;
  snippet: string;
  showSnippet: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="h-source"
      style={{
        border: "1px solid #e7e9ee",
        borderRadius: 11,
        padding: "13px 14px",
        cursor: "pointer",
        background: "#ffffff",
        transition: "all .15s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            flex: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 30,
            height: 22,
            padding: "0 8px",
            borderRadius: 6,
            background: "#fff5ee",
            color: "#b83800",
            fontSize: 11,
            fontWeight: 800,
            border: "1px solid #ffe5d3",
          }}
        >
          {badge}
        </span>
        <span
          style={{
            flex: 1,
            minWidth: 0,
            fontSize: 13.5,
            fontWeight: 700,
            color: "#5c1c00",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            fontSize: 12,
            fontWeight: 600,
            color: "#ff5001",
            whiteSpace: "nowrap",
          }}
        >
          Buka teks <ChevronRight size={14} sw={2.2} />
        </span>
      </div>
      {showSnippet && (
        <div style={{ display: "flex", gap: 8, marginTop: 9, paddingLeft: 2 }}>
          <span style={{ width: 2, flex: "none", background: "#ffd9bf", borderRadius: 2 }} />
          <span style={{ fontSize: 12.5, lineHeight: 1.5, color: "#8a6a52", fontStyle: "italic" }}>
            {snippet}
          </span>
        </div>
      )}
    </div>
  );
}

function CheckRow({
  ok = false,
  last = false,
  children,
}: {
  ok?: boolean;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: ok ? "center" : "flex-start",
        gap: 11,
        padding: "11px 15px",
        borderBottom: last ? "none" : "1px solid #f2efeb",
      }}
    >
      <span
        style={{
          width: 22,
          height: 22,
          flex: "none",
          borderRadius: 999,
          background: ok ? "#d1fae5" : "#fef3c7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: ok ? 0 : 1,
        }}
      >
        {ok ? (
          <Check size={13} sw={3} stroke="#047857" />
        ) : (
          <AlertTriangle size={13} sw={2.4} stroke="#b45309" />
        )}
      </span>
      <span
        style={{
          flex: 1,
          fontSize: 13.5,
          lineHeight: ok ? undefined : 1.5,
          color: "#3f2a1c",
          fontWeight: 500,
        }}
      >
        {children}
      </span>
    </div>
  );
}

function DocPreview() {
  return (
    <div
      style={{
        width: 212,
        background: "#ffffff",
        border: "1px solid #ffe5d3",
        borderRadius: 13,
        padding: 9,
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          position: "relative",
          height: 128,
          borderRadius: 8,
          background: "#faf8f5",
          border: "1px solid #efe9e2",
          overflow: "hidden",
          padding: "12px 13px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ width: 74, height: 5, borderRadius: 2, background: "#e2d8cd" }} />
            <span style={{ width: 50, height: 4, borderRadius: 2, background: "#ece4da" }} />
          </div>
          <span
            style={{
              fontSize: 7,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: "#c9bbab",
              border: "1px solid #e2d8cd",
              borderRadius: 3,
              padding: "2px 4px",
            }}
          >
            FAKTUR PAJAK
          </span>
        </div>
        <div style={{ height: 1, background: "#e8e0d6", margin: "9px 0" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {["88%", "96%", "70%", "84%"].map((w, i) => (
            <span key={i} style={{ width: w, height: 4, borderRadius: 2, background: "#ebe3d9" }} />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            right: 9,
            bottom: 9,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 4,
          }}
        >
          <span style={{ width: 40, height: 5, borderRadius: 2, background: "#d8cd1f", opacity: 0.5 }} />
          <span style={{ width: 30, height: 4, borderRadius: 2, background: "#e2d8cd" }} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 4px 2px" }}>
        <Camera size={14} stroke="#9a8d82" style={{ flex: "none" }} />
        <span
          style={{
            flex: 1,
            fontSize: 11.5,
            fontWeight: 600,
            color: "#8a7d70",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          faktur-pajak-mei.jpg
        </span>
      </div>
    </div>
  );
}

function MenuItem({
  icon,
  label,
  right,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  right?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="h-menuitem"
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "9px 10px",
        border: "none",
        background: "transparent",
        borderRadius: 9,
        fontSize: 13.5,
        fontWeight: 500,
        color: "#3f2a1c",
        cursor: "pointer",
        textAlign: "left",
        transition: "background .12s",
      }}
    >
      {icon}
      <span style={{ flex: 1 }}>{label}</span>
      {right}
    </button>
  );
}

/* ---------------- Settings modal ---------------- */

const mono2 = "'JetBrains Mono', monospace";

function SettingsModal({
  tab,
  navStyle,
  onClose,
  onGoTagihan,
}: {
  tab: SettingsTab;
  navStyle: (id: SettingsTab) => {
    active: boolean;
    bg: string;
    fg: string;
    icon: string;
    onClick: () => void;
  };
  onClose: () => void;
  onGoTagihan: () => void;
}) {
  const navItems: { id: SettingsTab; label: string; icon: (c: string) => React.ReactNode }[] = [
    { id: "umum", label: "Umum", icon: (c) => <Gear size={17} stroke={c} style={{ flex: "none" }} /> },
    { id: "akun", label: "Akun", icon: (c) => <User size={17} stroke={c} style={{ flex: "none" }} /> },
    {
      id: "langganan",
      label: "Langganan",
      icon: (c) => <Sparkles size={17} stroke={c} style={{ flex: "none" }} />,
    },
    {
      id: "tagihan",
      label: "Tagihan",
      icon: (c) => <CreditCard size={17} stroke={c} style={{ flex: "none" }} />,
    },
    {
      id: "penggunaan",
      label: "Penggunaan",
      icon: (c) => <BarChart size={17} stroke={c} style={{ flex: "none" }} />,
    },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(50,22,4,0.34)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "min(960px,94vw)",
          height: "min(680px,90vh)",
          display: "flex",
          background: "#ffffff",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 32px 80px -20px rgba(50,22,4,0.45)",
        }}
      >
        <button onClick={onClose} title="Tutup" className="h-iconbtn" style={{ ...iconBtn, position: "absolute", top: 16, right: 16, zIndex: 5, width: 34, height: 34, borderRadius: 9 }}>
          <Close size={17} sw={2.2} />
        </button>

        {/* nav */}
        <aside
          style={{
            width: 252,
            flex: "none",
            background: "#faf8f5",
            borderRight: "1px solid #eceae6",
            display: "flex",
            flexDirection: "column",
            padding: "18px 14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              height: 38,
              padding: "0 12px",
              border: "1px solid #e7e9ee",
              background: "#ffffff",
              borderRadius: 9,
              marginBottom: 16,
            }}
          >
            <Search size={15} stroke="#bcae9f" />
            <span style={{ fontSize: 13, color: "#bcae9f" }}>Cari pengaturan</span>
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#bcae9f",
              padding: "0 12px 9px",
            }}
          >
            Pengaturan
          </div>

          {navItems.map((it, idx) => {
            const ns = navStyle(it.id);
            return (
              <div
                key={it.id}
                onClick={ns.onClick}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "10px 12px",
                  borderRadius: 9,
                  cursor: "pointer",
                  marginBottom: idx === navItems.length - 1 ? 0 : 3,
                  background: ns.bg,
                  transition: "background .12s",
                }}
              >
                {it.icon(ns.icon)}
                <span style={{ fontSize: 13.5, fontWeight: 600, color: ns.fg }}>{it.label}</span>
              </div>
            );
          })}

          <div style={{ flex: 1 }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "10px 12px",
              background: "#ffffff",
              border: "1px solid #eceae6",
              borderRadius: 11,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nqr-icon.svg" alt="NDP" style={{ height: 26, width: 26, objectFit: "contain", flex: "none" }} />
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "#5c1c00" }}>NDP</span>
              <span style={{ fontSize: 10, color: "#9a8d82" }}>Nexus Digital Platform</span>
            </span>
          </div>
        </aside>

        {/* content */}
        <div className="nq-scroll" style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "34px 38px 38px" }}>
          {tab === "umum" && <SettingsUmum />}
          {tab === "akun" && <SettingsAkun />}
          {tab === "langganan" && <SettingsLangganan onGoTagihan={onGoTagihan} />}
          {tab === "tagihan" && <SettingsTagihan />}
          {tab === "penggunaan" && <SettingsPenggunaan />}
        </div>
      </div>
    </div>
  );
}

const settingsH: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: "#5c1c00",
  letterSpacing: "-0.01em",
};
const rowBetween: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 24,
  padding: "18px 0",
  borderBottom: "1px solid #f2efeb",
};
const inputStyle: React.CSSProperties = {
  width: 280,
  height: 40,
  border: "1px solid #e2dcd4",
  borderRadius: 9,
  padding: "0 12px",
  fontSize: 14,
  color: "#3f2a1c",
  background: "#fff",
  outline: "none",
};

function SettingsUmum() {
  return (
    <div>
      <div style={{ ...settingsH, marginBottom: 6 }}>Profil</div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Foto profil</span>
        <span
          style={{
            width: 46,
            height: 46,
            borderRadius: 999,
            background: "#ff5001",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 17,
          }}
        >
          RA
        </span>
      </div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Nama lengkap</span>
        <input defaultValue="Rangga Adiputra" style={inputStyle} />
      </div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Jabatan</span>
        <input defaultValue="Analis Pajak Senior" style={inputStyle} />
      </div>
      <div style={rowBetween}>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Organisasi</span>
          <span style={{ fontSize: 12, color: "#9a8d82" }}>Dikelola oleh admin workspace</span>
        </span>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: "#8a7d70", padding: "0 12px" }}>
          PT Nusantara Energi (Persero)
        </span>
      </div>

      <div style={{ ...settingsH, margin: "30px 0 6px" }}>Preferensi</div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Tampilan</span>
        <div style={{ display: "flex", gap: 4, padding: 4, background: "#f3f1ed", borderRadius: 10 }}>
          {[
            { l: "Terang", on: true },
            { l: "Gelap", on: false },
            { l: "Sistem", on: false },
          ].map((t) => (
            <span
              key={t.l}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                height: 32,
                padding: "0 13px",
                borderRadius: 7,
                background: t.on ? "#ffffff" : "transparent",
                color: t.on ? "#5c1c00" : "#9a8d82",
                fontSize: 12.5,
                fontWeight: 600,
                cursor: t.on ? "default" : "pointer",
                boxShadow: t.on ? "0 1px 2px rgba(0,0,0,0.06)" : "none",
              }}
            >
              {t.l}
            </span>
          ))}
        </div>
      </div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Bahasa</span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            width: 280,
            height: 40,
            border: "1px solid #e2dcd4",
            borderRadius: 9,
            padding: "0 12px",
            fontSize: 14,
            color: "#3f2a1c",
            cursor: "pointer",
            justifyContent: "space-between",
          }}
        >
          <span>Indonesia</span>
          <ChevronDown size={15} stroke="#bcae9f" />
        </div>
      </div>
      <div style={{ ...rowBetween, borderBottom: "none" }}>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Sitasi sumber otomatis</span>
          <span style={{ fontSize: 12, color: "#9a8d82" }}>Tampilkan cuplikan rujukan di setiap jawaban</span>
        </span>
        <span
          style={{
            width: 44,
            height: 25,
            borderRadius: 999,
            background: "#ff5001",
            position: "relative",
            cursor: "pointer",
            flex: "none",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 3,
              right: 3,
              width: 19,
              height: 19,
              borderRadius: 999,
              background: "#fff",
            }}
          />
        </span>
      </div>
    </div>
  );
}

function SettingsAkun() {
  return (
    <div>
      <div style={{ ...settingsH, marginBottom: 6 }}>Akun</div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Email</span>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: "#8a7d70", padding: "0 12px" }}>
          rangga.adiputra@nusantaraenergi.co.id
        </span>
      </div>
      <div style={rowBetween}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Kata sandi</span>
        <button className="h-soft" style={btnGhost}>
          Ubah kata sandi
        </button>
      </div>
      <div style={rowBetween}>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Autentikasi dua faktor</span>
          <span style={{ fontSize: 12, color: "#9a8d82" }}>Aktif via aplikasi authenticator</span>
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            height: 28,
            padding: "0 11px",
            borderRadius: 999,
            background: "#d1fae5",
            color: "#047857",
            fontSize: 11.5,
            fontWeight: 700,
          }}
        >
          <Check size={13} sw={3} />
          Aktif
        </span>
      </div>
      <div style={rowBetween}>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#5c1c00" }}>Single Sign-On (SSO)</span>
          <span style={{ fontSize: 12, color: "#9a8d82" }}>Tersedia pada paket Enterprise</span>
        </span>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: "#bcae9f", padding: "0 12px" }}>Tidak aktif</span>
      </div>
      <div style={{ ...rowBetween, borderBottom: "none" }}>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#c0392b" }}>Hapus akun</span>
          <span style={{ fontSize: 12, color: "#9a8d82" }}>Tindakan ini permanen dan tidak dapat dibatalkan</span>
        </span>
        <button
          className="h-danger"
          style={{
            height: 38,
            padding: "0 15px",
            border: "1px solid #f3c9c2",
            background: "#fff",
            color: "#c0392b",
            borderRadius: 9,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all .15s",
          }}
        >
          Hapus akun
        </button>
      </div>
    </div>
  );
}

const btnGhost: React.CSSProperties = {
  height: 38,
  padding: "0 15px",
  border: "1px solid #e7e9ee",
  background: "#fff",
  color: "#5c1c00",
  borderRadius: 9,
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all .15s",
};

function PlanFeature({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span style={{ display: "flex", gap: 8, fontSize: 12, color: "#4a3a2c", lineHeight: 1.4 }}>
      <Check size={14} sw={2.6} stroke={accent ? "#ff5001" : "#047857"} style={{ flex: "none", marginTop: 1 }} />
      {children}
    </span>
  );
}

function SettingsLangganan({ onGoTagihan }: { onGoTagihan: () => void }) {
  return (
    <div>
      <div style={{ ...settingsH, marginBottom: 14 }}>Langganan</div>

      <div
        style={{
          border: "1px solid #ffc8a3",
          background: "linear-gradient(135deg,#fff9f4,#fff5ee)",
          borderRadius: 14,
          padding: 20,
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#b83800",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: 999, background: "#10b981" }} /> Paket aktif
            </span>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#5c1c00", letterSpacing: "-0.01em" }}>
              Paket Tim
            </span>
            <span style={{ fontSize: 13, color: "#8a6a52" }}>
              Rp 1.500.000 / pengguna / bulan · 12 pengguna
            </span>
          </div>
          <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#5c1c00" }}>Rp 18.000.000</span>
            <span style={{ fontSize: 12, color: "#8a6a52" }}>Diperpanjang 1 Jul 2026</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 9, marginTop: 16, flexWrap: "wrap" }}>
          <button className="h-primary" style={{ ...btnGhost, border: "none", background: "#ff5001", color: "#fff" }}>
            Kelola tim
          </button>
          <button
            onClick={onGoTagihan}
            className="h-outline-accent"
            style={{ ...btnGhost, border: "1px solid #ffc8a3", color: "#b83800" }}
          >
            Lihat tagihan
          </button>
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 12 }}>Bandingkan paket</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {/* Profesional */}
        <div style={planCard}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#5c1c00" }}>Profesional</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#5c1c00" }}>
              Rp 750rb<span style={{ fontSize: 11, fontWeight: 500, color: "#9a8d82" }}> /pengguna/bln</span>
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <PlanFeature>1 konsultan AI</PlanFeature>
            <PlanFeature>Tanya-jawab tak terbatas</PlanFeature>
            <PlanFeature>Pemeriksaan dokumen 50/bln</PlanFeature>
            <PlanFeature>Riwayat 30 hari</PlanFeature>
          </div>
          <div style={{ flex: 1 }} />
          <button className="h-soft" style={{ ...planBtn, border: "1px solid #e7e9ee", background: "#fff", color: "#5c1c00" }}>
            Turunkan
          </button>
        </div>

        {/* Tim (current) */}
        <div style={{ ...planCard, border: "2px solid #ff5001", position: "relative" }}>
          <span
            style={{
              position: "absolute",
              top: -10,
              left: 18,
              background: "#ff5001",
              color: "#fff",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              padding: "3px 9px",
              borderRadius: 999,
            }}
          >
            Paket Anda
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#5c1c00" }}>Tim</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#5c1c00" }}>
              Rp 1,5jt<span style={{ fontSize: 11, fontWeight: 500, color: "#9a8d82" }}> /pengguna/bln</span>
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <PlanFeature accent>Kedua konsultan AI</PlanFeature>
            <PlanFeature accent>Pemeriksaan dokumen tanpa batas</PlanFeature>
            <PlanFeature accent>Eskalasi ke pakar 5/bln</PlanFeature>
            <PlanFeature accent>Kolaborasi &amp; riwayat tim</PlanFeature>
          </div>
          <div style={{ flex: 1 }} />
          <button style={{ ...planBtn, border: "none", background: "#f3f1ed", color: "#9a8d82", cursor: "default" }}>
            Paket aktif
          </button>
        </div>

        {/* Enterprise */}
        <div style={planCard}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#5c1c00" }}>Enterprise</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#5c1c00" }}>
              Khusus<span style={{ fontSize: 11, fontWeight: 500, color: "#9a8d82" }}> hubungi sales</span>
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <PlanFeature>Semua fitur Tim</PlanFeature>
            <PlanFeature>SSO/SAML &amp; audit log</PlanFeature>
            <PlanFeature>Eskalasi pakar tanpa batas</PlanFeature>
            <PlanFeature>SLA, retensi &amp; deploy on-prem</PlanFeature>
          </div>
          <div style={{ flex: 1 }} />
          <button className="h-primary" style={{ ...planBtn, border: "none", background: "#ff5001", color: "#fff" }}>
            Hubungi sales
          </button>
        </div>
      </div>
    </div>
  );
}

const planCard: React.CSSProperties = {
  border: "1px solid #e7e9ee",
  borderRadius: 14,
  padding: 18,
  display: "flex",
  flexDirection: "column",
  gap: 13,
  background: "#fff",
};
const planBtn: React.CSSProperties = {
  height: 38,
  borderRadius: 9,
  fontSize: 12.5,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all .15s",
};

function SettingsTagihan() {
  const invoices = [
    { d: "1 Jun 2026", sub: "Paket Tim · 12 pengguna", amt: "Rp 18.000.000" },
    { d: "1 Mei 2026", sub: "Paket Tim · 12 pengguna", amt: "Rp 18.000.000" },
    { d: "1 Apr 2026", sub: "Paket Tim · 10 pengguna", amt: "Rp 15.000.000" },
  ];
  return (
    <div>
      <div style={{ ...settingsH, marginBottom: 14 }}>Tagihan</div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          border: "1px solid #e7e9ee",
          borderRadius: 13,
          padding: "16px 18px",
          marginBottom: 22,
          background: "#faf8f5",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600 }}>Tagihan berikutnya</span>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#5c1c00" }}>Rp 18.000.000</span>
        </div>
        <span style={{ fontSize: 13, color: "#8a7d70", fontWeight: 600 }}>Jatuh tempo 1 Jul 2026</span>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 10 }}>Metode pembayaran</div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 13,
          border: "1px solid #e7e9ee",
          borderRadius: 12,
          padding: "14px 16px",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            width: 44,
            height: 30,
            flex: "none",
            borderRadius: 6,
            background: "#1a1f71",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          VISA
        </span>
        <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: "#5c1c00" }}>Visa •••• 4242</span>
          <span style={{ fontSize: 11.5, color: "#9a8d82" }}>Kedaluwarsa 08/27</span>
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            height: 24,
            padding: "0 9px",
            borderRadius: 999,
            background: "#f3f1ed",
            color: "#8a7d70",
            fontSize: 10.5,
            fontWeight: 700,
          }}
        >
          Utama
        </span>
        <button className="h-soft" style={{ ...btnGhost, height: 34, borderRadius: 8, fontSize: 12.5 }}>
          Ubah
        </button>
      </div>
      <button
        className="h-dashed"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: 38,
          padding: "0 14px",
          border: "1px dashed #d8cfc6",
          background: "#fff",
          color: "#8a7d70",
          borderRadius: 9,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          marginBottom: 26,
          transition: "all .15s",
        }}
      >
        <Plus size={15} />
        Tambah metode pembayaran
      </button>

      <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 10 }}>Informasi penagihan</div>
      <div style={{ border: "1px solid #e7e9ee", borderRadius: 12, overflow: "hidden", marginBottom: 26 }}>
        <InfoRow k="Nama wajib pajak" v="PT Nusantara Energi (Persero)" />
        <InfoRow k="NPWP" v="01.234.567.8-051.000" mono />
        <InfoRow k="Alamat" v="Jl. Medan Merdeka Sel. No. 11, Jakarta Pusat 10110" />
        <InfoRow k="Email penagihan" v="finance@nusantaraenergi.co.id" last />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00" }}>Riwayat tagihan</span>
        <span style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600 }}>Faktur pajak otomatis terbit</span>
      </div>
      <div style={{ border: "1px solid #e7e9ee", borderRadius: 12, overflow: "hidden" }}>
        {invoices.map((inv, i) => (
          <div
            key={inv.d}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "13px 16px",
              borderBottom: i === invoices.length - 1 ? "none" : "1px solid #f2efeb",
            }}
          >
            <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#5c1c00" }}>{inv.d}</span>
              <span style={{ fontSize: 11.5, color: "#9a8d82" }}>{inv.sub}</span>
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00" }}>{inv.amt}</span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                height: 24,
                padding: "0 9px",
                borderRadius: 999,
                background: "#d1fae5",
                color: "#047857",
                fontSize: 10.5,
                fontWeight: 700,
              }}
            >
              Lunas
            </span>
            <button title="Unduh faktur" className="h-iconbtn" style={{ ...iconBtn, color: "#9a8d82" }}>
              <Download size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ k, v, mono = false, last = false }: { k: string; v: string; mono?: boolean; last?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        padding: "13px 16px",
        borderBottom: last ? "none" : "1px solid #f2efeb",
      }}
    >
      <span style={{ fontSize: 12.5, color: "#9a8d82", fontWeight: 600 }}>{k}</span>
      <span
        style={{
          fontSize: 13,
          color: "#3f2a1c",
          fontWeight: 600,
          textAlign: "right",
          fontFamily: mono ? mono2 : undefined,
          maxWidth: "60%",
        }}
      >
        {v}
      </span>
    </div>
  );
}

function SettingsPenggunaan() {
  return (
    <div>
      <div style={{ ...settingsH, marginBottom: 5 }}>Penggunaan</div>
      <div style={{ fontSize: 13, color: "#9a8d82", marginBottom: 18 }}>Periode 1 Jun – 30 Jun 2026</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="Pertanyaan terjawab" value="1.284" />
        <StatCard label="Dokumen diperiksa" value="96" />
      </div>
      <UsageBar label="Eskalasi ke pakar" quota="3 / 5 kuota" pct="60%" color="#ff5001" />
      <UsageBar label="Pengguna aktif" quota="11 / 12 kursi" pct="92%" color="#2563eb" last />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        border: "1px solid #e7e9ee",
        borderRadius: 13,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <span style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 26, fontWeight: 800, color: "#5c1c00" }}>{value}</span>
    </div>
  );
}

function UsageBar({
  label,
  quota,
  pct,
  color,
  last = false,
}: {
  label: string;
  quota: string;
  pct: string;
  color: string;
  last?: boolean;
}) {
  return (
    <div
      style={{
        border: "1px solid #e7e9ee",
        borderRadius: 13,
        padding: 18,
        marginBottom: last ? 0 : 14,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#5c1c00" }}>{label}</span>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: "#8a7d70" }}>{quota}</span>
      </div>
      <div style={{ height: 9, borderRadius: 999, background: "#f3f1ed", overflow: "hidden" }}>
        <div style={{ width: pct, height: "100%", background: color, borderRadius: 999 }} />
      </div>
    </div>
  );
}
