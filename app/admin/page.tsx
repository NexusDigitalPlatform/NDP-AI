"use client";

import React, { useState } from "react";
import {
  Truck,
  History,
  LayoutDashboard,
  Book,
  UsersRound,
  Bot,
  PersonStanding,
  FileCheck,
  Logout,
  ArrowLeft,
  Clock,
  ChevronRight,
  Plus,
  Check,
  Scale,
  Calculator,
} from "../icons";

type Account = "pakar" | "operator" | "both";
type Section =
  | "antrian"
  | "riwayat"
  | "ikhtisar"
  | "regulasi"
  | "pengguna"
  | "konsultan"
  | "roster"
  | "audit";

type Citation = { badge: string; title: string; snippet: string };
type Case = {
  id: string;
  client: string;
  company: string;
  initials: string;
  consultant: "pajak" | "akuntan";
  priority: "tinggi" | "sedang";
  sla: string;
  waited: string;
  question: string;
  aiAnswer: string;
  citations: Citation[];
};

const mono = "'JetBrains Mono', monospace";

const CASES: Case[] = [
  {
    id: "ESK-2041",
    client: "Rangga Adiputra",
    company: "PT Nusantara Energi",
    initials: "RA",
    consultant: "pajak",
    priority: "tinggi",
    sla: "34 mnt",
    waited: "1 jam 6 mnt",
    question:
      "Apakah skema merger dua anak usaha BUMN kami bisa memanfaatkan fasilitas pajak penggabungan usaha dengan nilai buku?",
    aiAnswer:
      "Penggunaan nilai buku dalam penggabungan usaha dimungkinkan sepanjang memenuhi syarat tujuan bisnis dan memperoleh persetujuan Dirjen Pajak, sebagaimana diatur dalam PMK tentang penggunaan nilai buku atas pengalihan harta. Namun, struktur antar-BUMN memiliki ketentuan khusus yang sebaiknya dikonfirmasi pakar.",
    citations: [
      {
        badge: "PMK",
        title: "PMK 56/2021 — Nilai Buku Penggabungan",
        snippet:
          "“…Wajib Pajak dapat menggunakan nilai buku atas pengalihan harta dalam rangka penggabungan, peleburan, pemekaran usaha setelah memperoleh persetujuan.”",
      },
      {
        badge: "Psl",
        title: "Pasal 10 ayat (3) UU PPh",
        snippet:
          "“…nilai perolehan atau pengalihan harta yang dialihkan dalam rangka penggabungan ditentukan berdasarkan nilai sisa buku.”",
      },
    ],
  },
  {
    id: "ESK-2040",
    client: "Siti Maharani",
    company: "PT Bank Sentosa",
    initials: "SM",
    consultant: "pajak",
    priority: "sedang",
    sla: "2 jam",
    waited: "22 mnt",
    question:
      "Bagaimana perlakuan PPh atas bunga obligasi yang diterima nasabah institusi luar negeri dengan tax treaty?",
    aiAnswer:
      "Tarif PPh atas bunga obligasi bagi WP luar negeri pada prinsipnya 20%, namun dapat diturunkan sesuai tarif P3B (tax treaty) yang berlaku sepanjang dilengkapi Surat Keterangan Domisili (SKD/DGT) yang sah.",
    citations: [
      {
        badge: "PP",
        title: "PP 91/2021 — PPh Bunga Obligasi",
        snippet:
          "“…atas penghasilan berupa bunga obligasi yang diterima Wajib Pajak luar negeri dikenai tarif sesuai ketentuan P3B.”",
      },
    ],
  },
  {
    id: "ESK-2039",
    client: "Budi Santoso",
    company: "PT Karya Manufaktur",
    initials: "BS",
    consultant: "akuntan",
    priority: "sedang",
    sla: "3 jam",
    waited: "15 mnt",
    question:
      "Apakah biaya pengembangan perangkat lunak internal kami harus dikapitalisasi atau dibebankan menurut PSAK?",
    aiAnswer:
      "Berdasarkan PSAK 19 (Aset Takberwujud), biaya tahap pengembangan dikapitalisasi bila memenuhi seluruh kriteria kelayakan teknis dan manfaat ekonomi masa depan; biaya tahap riset dibebankan saat terjadi. Penentuan batas tahap memerlukan pertimbangan profesional.",
    citations: [
      {
        badge: "PSAK",
        title: "PSAK 19 — Aset Takberwujud",
        snippet:
          "“…pengeluaran pada tahap riset diakui sebagai beban; pengeluaran tahap pengembangan diakui sebagai aset takberwujud bila kriteria terpenuhi.”",
      },
    ],
  },
  {
    id: "ESK-2038",
    client: "Dewi Lestari",
    company: "PT Logistik Andalan",
    initials: "DL",
    consultant: "pajak",
    priority: "sedang",
    sla: "4 jam",
    waited: "8 mnt",
    question: "Faktur pajak masukan yang terlambat kami terima 4 bulan, masih bisa dikreditkan tidak?",
    aiAnswer:
      "Pajak Masukan dapat dikreditkan pada Masa Pajak yang sama atau paling lama 3 bulan setelah berakhirnya Masa Pajak terkait, sepanjang belum dibebankan dan belum dilakukan pemeriksaan. Keterlambatan 4 bulan berpotensi melewati batas — perlu pengecekan lebih lanjut.",
    citations: [
      {
        badge: "Psl",
        title: "Pasal 9 UU PPN",
        snippet:
          "“…Pajak Masukan yang dapat dikreditkan tetapi belum dikreditkan dapat dikreditkan paling lama 3 bulan setelah berakhirnya Masa Pajak.”",
      },
    ],
  },
];

const HISTORY = [
  { question: "Tarif PPh final UMKM PP 55/2022 untuk omzet > 4,8M", client: "Andi Wijaya", date: "17 Jun 2026", outcome: "Disetujui" },
  { question: "Koreksi fiskal atas biaya entertainment tanpa daftar nominatif", client: "Maya Sari", date: "16 Jun 2026", outcome: "Dikoreksi" },
  { question: "PPN atas penyerahan BKP antar cabang satu PKP", client: "Hendra Gunawan", date: "16 Jun 2026", outcome: "Disetujui" },
  { question: "Pengakuan pendapatan kontrak konstruksi PSAK 72", client: "Rina Kusuma", date: "15 Jun 2026", outcome: "Dikoreksi" },
  { question: "Kewajiban pemotongan PPh 23 atas jasa manajemen", client: "Eko Prasetyo", date: "14 Jun 2026", outcome: "Disetujui" },
];

const SOURCES = [
  { type: "UU", title: "UU No. 7 Tahun 2021 — Harmonisasi Peraturan Perpajakan", version: "v2021.1", updated: "12 Jun 2026", status: "Aktif" },
  { type: "UU", title: "UU No. 36 Tahun 2008 — Pajak Penghasilan", version: "v2008.4", updated: "12 Jun 2026", status: "Aktif" },
  { type: "PP", title: "PP No. 55 Tahun 2022 — PPh atas Penghasilan Tertentu", version: "v2022.1", updated: "08 Jun 2026", status: "Aktif" },
  { type: "PMK", title: "PMK No. 56 Tahun 2021 — Penggunaan Nilai Buku", version: "v2021.1", updated: "02 Mei 2026", status: "Perlu tinjau" },
  { type: "PSAK", title: "PSAK 72 — Pendapatan dari Kontrak dengan Pelanggan", version: "rev 2023", updated: "20 Apr 2026", status: "Aktif" },
  { type: "PSAK", title: "PSAK 19 — Aset Takberwujud", version: "rev 2022", updated: "20 Apr 2026", status: "Perlu tinjau" },
];

const USERS = [
  { name: "Rangga Adiputra", email: "rangga.a@nusantaraenergi.co.id", initials: "RA", role: "Anggota tim", status: "Aktif", ok: true, av: "#ff5001" },
  { name: "Sari Pratiwi", email: "sari.p@ndp.id", initials: "SP", role: "Pakar bersertifikat", status: "Aktif", ok: true, av: "#b83800" },
  { name: "Bima Operator", email: "bima.op@ndp.id", initials: "BO", role: "Operator", status: "Aktif", ok: true, av: "#5c1c00" },
  { name: "Maya Sari", email: "maya.s@nusantaraenergi.co.id", initials: "MS", role: "Anggota tim", status: "Aktif", ok: true, av: "#2563eb" },
  { name: "Eko Prasetyo", email: "eko.p@nusantaraenergi.co.id", initials: "EP", role: "Anggota tim", status: "Diundang", ok: false, av: "#9a8d82" },
];

const EXPERTS = [
  { name: "Dr. Sari Pratiwi", initials: "SP", cert: "BKP / Konsultan Pajak C", specialty: "PPh Badan, M&A", load: "3 kasus", status: "Tersedia", avail: "free" },
  { name: "Hendra Gunawan, Ak.", initials: "HG", cert: "CPA / Ak.", specialty: "PPN, faktur", load: "5 kasus", status: "Sibuk", avail: "busy" },
  { name: "Rina Kusuma, Ak.", initials: "RK", cert: "CPA / CA", specialty: "PSAK, pelaporan", load: "2 kasus", status: "Tersedia", avail: "free" },
  { name: "Agus Salim, BKP", initials: "AS", cert: "BKP / Konsultan Pajak B", specialty: "Internasional, P3B", load: "0 kasus", status: "Offline", avail: "off" },
];

const AUDIT = [
  { actor: "Sari Pratiwi", action: "menyelesaikan kasus eskalasi", target: "ESK-2037", time: "19 Jun 2026, 09:42", kind: "ok" },
  { actor: "Bima Operator", action: "memperbarui sumber regulasi", target: "PMK 56/2021", time: "19 Jun 2026, 08:15", kind: "edit" },
  { actor: "Sistem", action: "mengeskalasi otomatis (keyakinan rendah)", target: "ESK-2041", time: "19 Jun 2026, 07:58", kind: "warn" },
  { actor: "Bima Operator", action: "mengundang pengguna", target: "eko.p@nusantaraenergi.co.id", time: "18 Jun 2026, 16:30", kind: "edit" },
  { actor: "Rina Kusuma", action: "mengoreksi draf jawaban AI", target: "ESK-2035", time: "18 Jun 2026, 14:11", kind: "ok" },
  { actor: "Bima Operator", action: "menonaktifkan sumber kedaluwarsa", target: "SE-62/PJ/2013", time: "17 Jun 2026, 11:05", kind: "warn" },
];

const METRICS = [
  { glyph: "Q", value: "1.284", label: "Pertanyaan / bln", delta: "+12% vs bln lalu", iconBg: "rgba(255,80,1,0.10)", iconFg: "#ff5001" },
  { glyph: "D", value: "96", label: "Dokumen diperiksa", delta: "+8% vs bln lalu", iconBg: "rgba(37,99,235,0.10)", iconFg: "#2563eb" },
  { glyph: "E", value: "4", label: "Eskalasi aktif", delta: "1 mendekati SLA", iconBg: "rgba(180,83,9,0.12)", iconFg: "#b45309" },
  { glyph: "U", value: "11/12", label: "Pengguna aktif", delta: "1 kursi tersedia", iconBg: "rgba(16,185,129,0.12)", iconFg: "#047857" },
];

function cn(role: "pajak" | "akuntan") {
  return role === "pajak"
    ? { label: "Konsultan Pajak AI", short: "Pajak", bg: "rgba(255,80,1,0.10)", fg: "#b83800" }
    : { label: "Konsultan Akuntan AI", short: "Akuntan", bg: "rgba(37,99,235,0.10)", fg: "#2563eb" };
}
function pri(p: "tinggi" | "sedang") {
  return p === "tinggi"
    ? { label: "Prioritas tinggi", bg: "#fef2f2", fg: "#b91c1c" }
    : { label: "Prioritas sedang", bg: "#fffbeb", fg: "#b45309" };
}

const TITLES: Record<Section, string> = {
  antrian: "Antrian eskalasi",
  riwayat: "Riwayat kasus",
  ikhtisar: "Ikhtisar operasional",
  regulasi: "Basis regulasi",
  pengguna: "Pengguna & peran",
  konsultan: "Konsultan AI",
  roster: "Roster pakar",
  audit: "Audit log",
};
const DESCS: Record<Section, string> = {
  antrian: "Kasus yang dieskalasi ke pakar bersertifikat (HITL)",
  riwayat: "Kasus yang sudah Anda tangani",
  ikhtisar: "Ringkasan kesehatan platform NDP",
  regulasi: "Kelola sumber regulasi terkurasi & versinya",
  pengguna: "Kontrol akses berbasis peran",
  konsultan: "Konfigurasi konsultan Pajak & Akuntan AI",
  roster: "Pakar bersertifikat penerima eskalasi",
  audit: "Jejak aktivitas platform",
};

export default function AdminPage() {
  // Roles come from the logged-in account; default 'both' shows all consoles.
  const account = "both" as Account;
  const hasPakar = account === "pakar" || account === "both";
  const hasOperator = account === "operator" || account === "both";

  const [section, setSection] = useState<Section>(hasPakar ? "antrian" : "ikhtisar");
  const [openCase, setOpenCase] = useState<string | null>(null);

  const active = CASES.find((c) => c.id === openCase) || null;
  const showDetail = hasPakar && section === "antrian" && !!active;

  const identity = {
    pakar: { name: "Dr. Sari Pratiwi", role: "Konsultan Pajak Bersertifikat (BKP)", initials: "SP", bg: "#b83800" },
    operator: { name: "Bima Operator", role: "Operator Platform", initials: "BO", bg: "#5c1c00" },
    both: { name: "Dr. Sari Pratiwi", role: "Pakar Bersertifikat · Operator", initials: "SP", bg: "#b83800" },
  }[account];

  const headerTitle = showDetail ? "Detail kasus eskalasi" : TITLES[section];
  const headerDesc = showDetail ? "Tinjau draf AI, koreksi bila perlu, lalu kirim ke klien" : DESCS[section];

  const selectSection = (id: Section) => {
    setSection(id);
    setOpenCase(null);
  };

  const NavItem = ({
    id,
    icon,
    label,
    badge,
  }: {
    id: Section;
    icon: (color: string) => React.ReactNode;
    label: string;
    badge?: number;
  }) => {
    const on = section === id;
    return (
      <div
        onClick={() => selectSection(id)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 11,
          padding: "10px 12px",
          borderRadius: 10,
          cursor: "pointer",
          marginBottom: 3,
          background: on ? "#fff5ee" : "transparent",
          transition: "background .12s",
        }}
      >
        {icon(on ? "#ff5001" : "#9a8d82")}
        <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600, color: on ? "#b83800" : "#4a3a2c" }}>
          {label}
        </span>
        {badge != null && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 20,
              height: 20,
              padding: "0 6px",
              borderRadius: 999,
              background: "#ff5001",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {badge}
          </span>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", overflow: "hidden", background: "#ffffff" }}>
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
          <img src="/nqr-icon.svg" alt="NDP" style={{ height: 34, width: 34, objectFit: "contain", display: "block" }} />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.01em", color: "#5c1c00" }}>NDP</span>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.04em", color: "#9a8d82" }}>Konsol Admin</span>
          </div>
        </div>

        <div className="nq-scroll" style={{ flex: 1, overflowY: "auto", padding: "16px 14px 8px" }}>
          {hasPakar && (
            <>
              <div style={navLabel}>Pakar bersertifikat</div>
              <NavItem id="antrian" label="Antrian eskalasi" badge={4} icon={(c) => <Truck size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="riwayat" label="Riwayat kasus" icon={(c) => <History size={18} stroke={c} style={{ flex: "none" }} />} />
            </>
          )}
          {hasOperator && (
            <>
              <div style={navLabel}>Operasional</div>
              <NavItem id="ikhtisar" label="Ikhtisar" icon={(c) => <LayoutDashboard size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="regulasi" label="Basis regulasi" icon={(c) => <Book size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="pengguna" label="Pengguna & peran" icon={(c) => <UsersRound size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="konsultan" label="Konsultan AI" icon={(c) => <Bot size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="roster" label="Roster pakar" icon={(c) => <PersonStanding size={18} stroke={c} style={{ flex: "none" }} />} />
              <NavItem id="audit" label="Audit log" icon={(c) => <FileCheck size={18} stroke={c} style={{ flex: "none" }} />} />
            </>
          )}
        </div>

        {/* identity */}
        <div style={{ borderTop: "1px solid #eceae6", padding: "12px 14px", display: "flex", alignItems: "center", gap: 11 }}>
          <span
            style={{
              width: 36,
              height: 36,
              flex: "none",
              borderRadius: 999,
              background: identity.bg,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            {identity.initials}
          </span>
          <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#5c1c00", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {identity.name}
            </span>
            <span style={{ fontSize: 11, color: "#9a8d82", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {identity.role}
            </span>
          </span>
          <button title="Keluar" className="h-logoutbtn" style={logoutBtn}>
            <Logout size={17} />
          </button>
        </div>
      </aside>

      {/* ============ MAIN ============ */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", background: "#ffffff" }}>
        <header
          style={{
            minHeight: 66,
            flex: "none",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 24px",
            borderBottom: "1px solid #eceae6",
            background: "#ffffff",
          }}
        >
          {showDetail && (
            <button onClick={() => setOpenCase(null)} title="Kembali" className="h-soft" style={backBtn}>
              <ArrowLeft size={18} />
            </button>
          )}
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25, minWidth: 0 }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#5c1c00", letterSpacing: "-0.01em" }}>{headerTitle}</span>
            <span style={{ fontSize: 12.5, color: "#9a8d82", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {headerDesc}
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
            <span style={{ width: 7, height: 7, borderRadius: 999, background: "#10b981", boxShadow: "0 0 0 3px rgba(16,185,129,0.16)" }} />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: "#357a5b" }}>Sistem normal</span>
          </div>
        </header>

        <div className="nq-scroll" style={{ flex: 1, overflowY: "auto", background: "#fdfbf9" }}>
          {hasPakar && section === "antrian" && !active && <QueueView onOpen={setOpenCase} />}
          {showDetail && active && <CaseDetail c={active} assignedTo={identity.name} />}
          {hasPakar && section === "riwayat" && <RiwayatView />}
          {hasOperator && section === "ikhtisar" && <IkhtisarView />}
          {hasOperator && section === "regulasi" && <RegulasiView />}
          {hasOperator && section === "pengguna" && <PenggunaView />}
          {hasOperator && section === "konsultan" && <KonsultanView />}
          {hasOperator && section === "roster" && <RosterView />}
          {hasOperator && section === "audit" && <AuditView />}
        </div>
      </main>
    </div>
  );
}

/* ---------------- shared styles ---------------- */

const navLabel: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.09em",
  textTransform: "uppercase",
  color: "#9a8d82",
  padding: "4px 6px 9px",
};
const logoutBtn: React.CSSProperties = {
  width: 30,
  height: 30,
  flex: "none",
  border: "none",
  background: "transparent",
  color: "#9a8d82",
  borderRadius: 7,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "background .15s",
};
const backBtn: React.CSSProperties = {
  width: 38,
  height: 38,
  flex: "none",
  border: "1px solid #e7e9ee",
  background: "#fff",
  color: "#5c1c00",
  borderRadius: 9,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all .15s",
};
const card: React.CSSProperties = { background: "#fff", border: "1px solid #eceae6", borderRadius: 14 };
const th: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  color: "#9a8d82",
};
const sectionTitle: React.CSSProperties = { fontSize: 13, fontWeight: 700, color: "#5c1c00" };
const pillBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  height: 38,
  padding: "0 14px",
  border: "none",
  background: "#ff5001",
  color: "#fff",
  borderRadius: 9,
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
  transition: "background .15s",
};

function StatusPill({ text, bg, fg, dot }: { text: string; bg: string; fg: string; dot?: string }) {
  return (
    <span
      style={{
        justifySelf: "start",
        display: "inline-flex",
        alignItems: "center",
        gap: dot ? 5 : 0,
        height: 24,
        padding: "0 10px",
        borderRadius: 999,
        background: bg,
        color: fg,
        fontSize: 11,
        fontWeight: 700,
      }}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: dot }} />}
      {text}
    </span>
  );
}

function Avatar({ initials, bg, gradient }: { initials: string; bg?: string; gradient?: boolean }) {
  return (
    <span
      style={{
        width: 32,
        height: 32,
        flex: "none",
        borderRadius: 999,
        background: gradient ? "linear-gradient(135deg,#ff7d3a,#b83800)" : bg,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        fontWeight: 700,
      }}
    >
      {initials}
    </span>
  );
}

/* ---------------- PAKAR: Queue ---------------- */

function QueueView({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 22 }}>
        <SummaryTile label="Menunggu Anda" value="4" />
        <SummaryTile label="Mendekati SLA" value="1" color="#b91c1c" />
        <SummaryTile label="Selesai hari ini" value="7" />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={sectionTitle}>Kasus tereskalasi</span>
        <span style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600 }}>Diurut: prioritas &amp; SLA</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {CASES.map((c) => {
          const co = cn(c.consultant);
          const pr = pri(c.priority);
          const slaColor = c.priority === "tinggi" ? "#b91c1c" : "#b45309";
          const border = c.priority === "tinggi" ? "#fde0dc" : "#eceae6";
          return (
            <div
              key={c.id}
              onClick={() => onOpen(c.id)}
              className="h-case"
              style={{ background: "#fff", border: `1px solid ${border}`, borderRadius: 14, padding: "16px 18px", cursor: "pointer", transition: "all .15s" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 9 }}>
                <Tag bg={co.bg} fg={co.fg}>{co.label}</Tag>
                <Tag bg={pr.bg} fg={pr.fg}>{pr.label}</Tag>
                <div style={{ flex: 1 }} />
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: slaColor }}>
                  <Clock size={13} />SLA {c.sla}
                </span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "#3f2a1c", lineHeight: 1.5, marginBottom: 8 }}>{c.question}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <span
                  style={{
                    width: 26,
                    height: 26,
                    flex: "none",
                    borderRadius: 999,
                    background: "#f1efeb",
                    color: "#8a7d70",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10.5,
                    fontWeight: 700,
                  }}
                >
                  {c.initials}
                </span>
                <span style={{ fontSize: 12.5, color: "#6e5d4e", fontWeight: 500 }}>
                  {c.client} · {c.company}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SummaryTile({ label, value, color = "#5c1c00" }: { label: string; value: string; color?: string }) {
  return (
    <div style={{ ...card, padding: "16px 18px" }}>
      <div style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600, marginBottom: 5 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color }}>{value}</div>
    </div>
  );
}

function Tag({ children, bg, fg }: { children: React.ReactNode; bg: string; fg: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: 24,
        padding: "0 10px",
        borderRadius: 999,
        background: bg,
        color: fg,
        fontSize: 11,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
}

/* ---------------- PAKAR: Case detail ---------------- */

function CaseDetail({ c, assignedTo }: { c: Case; assignedTo: string }) {
  const co = cn(c.consultant);
  const pr = pri(c.priority);
  const slaColor = c.priority === "tinggi" ? "#b91c1c" : "#b45309";
  const slaPanelBg = c.priority === "tinggi" ? "#fef2f2" : "#fffbeb";
  const slaPanelBorder = c.priority === "tinggi" ? "#fecaca" : "#fde68a";

  return (
    <div style={{ maxWidth: 1140, margin: "0 auto", padding: "24px 28px 32px", display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 22, alignItems: "start" }}>
      {/* left: conversation */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ ...card, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 42,
              height: 42,
              flex: "none",
              borderRadius: 999,
              background: "#5c1c00",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            {c.initials}
          </span>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: "#5c1c00" }}>{c.client}</span>
            <span style={{ fontSize: 12.5, color: "#9a8d82" }}>
              {c.company} · {co.label}
            </span>
          </div>
          <Tag bg={pr.bg} fg={pr.fg}>{pr.label}</Tag>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div
            style={{
              maxWidth: "82%",
              background: "#fff5ee",
              border: "1px solid #ffe5d3",
              borderRadius: "16px 16px 4px 16px",
              padding: "12px 16px",
              fontSize: 14,
              lineHeight: 1.55,
              color: "#5c1c00",
            }}
          >
            {c.question}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ width: 32, height: 32, flex: "none", borderRadius: 9, background: "rgba(255,80,1,0.10)", color: "#ff5001", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
            <Bot size={17} />
          </span>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#5c1c00" }}>Draf jawaban AI</span>
              <span style={{ display: "inline-flex", alignItems: "center", height: 20, padding: "0 8px", borderRadius: 999, background: "#eef2ff", color: "#3730a3", fontSize: 10, fontWeight: 700 }}>
                Menunggu tinjauan pakar
              </span>
            </div>
            <div style={{ fontSize: 14.5, lineHeight: 1.62, color: "#3f2a1c", background: "#fff", border: "1px solid #eceae6", borderRadius: 12, padding: "14px 16px" }}>
              {c.aiAnswer}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#bcae9f" }}>
                Sumber dirujuk AI
              </div>
              {c.citations.map((s, i) => (
                <div key={i} style={{ border: "1px solid #e7e9ee", borderRadius: 11, padding: "12px 14px", background: "#fff" }}>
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
                      {s.badge}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 700, color: "#5c1c00" }}>{s.title}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, fontWeight: 600, color: "#ff5001" }}>
                      Lihat <ChevronRight size={13} sw={2.2} />
                    </span>
                  </div>
                  <div style={{ fontSize: 12, lineHeight: 1.5, color: "#8a6a52", fontStyle: "italic", marginTop: 8, borderLeft: "2px solid #ffd9bf", paddingLeft: 9 }}>
                    {s.snippet}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* right: expert action panel */}
      <div style={{ position: "sticky", top: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: slaPanelBg, border: `1px solid ${slaPanelBorder}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 11 }}>
          <Clock size={20} stroke={slaColor} style={{ flex: "none" }} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
            <span style={{ fontSize: 11.5, color: "#8a7d70", fontWeight: 600 }}>Tenggat SLA</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: slaColor }}>Sisa {c.sla}</span>
          </div>
        </div>

        <div style={{ ...card, padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 11 }}>Tinjauan &amp; jawaban pakar</div>
          <textarea
            rows={7}
            defaultValue="Konfirmasi: tarif PPh Badan 22% sudah tepat (UU HPP). Tambahan untuk konteks klien: pastikan pemanfaatan tarif 19% Tbk memenuhi syarat kepemilikan publik ≥40% sepanjang tahun pajak."
            placeholder="Tinjau draf AI di kiri. Setujui apa adanya, atau koreksi/lengkapi sebelum dikirim ke klien…"
            style={{
              width: "100%",
              border: "1px solid #e2dcd4",
              borderRadius: 10,
              padding: "11px 12px",
              fontSize: 13.5,
              lineHeight: 1.55,
              color: "#3f2a1c",
              background: "#fdfbf9",
              outline: "none",
              resize: "vertical",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 11, padding: "9px 11px", background: "#f9f8f6", border: "1px solid #eceae6", borderRadius: 9 }}>
            <span style={{ width: 18, height: 18, flex: "none", borderRadius: 5, background: "#ff5001", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Check size={12} sw={3} stroke="#fff" />
            </span>
            <span style={{ fontSize: 11.5, color: "#6e5d4e", fontWeight: 500 }}>
              Tandai sebagai <b style={{ color: "#5c1c00" }}>ditinjau pakar bersertifikat</b>
            </span>
          </div>
          <div style={{ display: "flex", gap: 9, marginTop: 13 }}>
            <button className="h-primary" style={{ flex: 1, height: 42, border: "none", background: "#ff5001", color: "#fff", borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: "pointer", boxShadow: "0 1px 2px rgba(255,80,1,0.3)", transition: "background .15s" }}>
              Kirim ke klien
            </button>
            <button className="h-soft" style={{ height: 42, padding: "0 15px", border: "1px solid #e7e9ee", background: "#fff", color: "#5c1c00", borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: "pointer", transition: "all .15s" }}>
              Simpan draf
            </button>
          </div>
        </div>

        <div style={{ ...card, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
          <MetaRow k="ID kasus" v={c.id} mono />
          <MetaRow k="Konsultan" v={co.label} />
          <MetaRow k="Ditugaskan ke" v={assignedTo} />
        </div>
      </div>
    </div>
  );
}

function MetaRow({ k, v, mono: isMono = false }: { k: string; v: string; mono?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600 }}>{k}</span>
      <span style={{ fontSize: 12.5, color: "#5c1c00", fontWeight: 600, fontFamily: isMono ? mono : undefined }}>{v}</span>
    </div>
  );
}

/* ---------------- PAKAR: Riwayat ---------------- */

function RiwayatView() {
  const cols = "2.4fr 1fr 1fr 0.9fr";
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ ...card, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", background: "#faf8f5", borderBottom: "1px solid #eceae6", ...th }}>
          <span>Pertanyaan</span>
          <span>Klien</span>
          <span>Tanggal</span>
          <span>Hasil</span>
        </div>
        {HISTORY.map((h, i) => {
          const ok = h.outcome === "Disetujui";
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "14px 18px", borderBottom: "1px solid #f2efeb", alignItems: "center" }}>
              <span style={{ fontSize: 13, color: "#3f2a1c", fontWeight: 500, lineHeight: 1.4 }}>{h.question}</span>
              <span style={{ fontSize: 12.5, color: "#6e5d4e" }}>{h.client}</span>
              <span style={{ fontSize: 12.5, color: "#9a8d82" }}>{h.date}</span>
              <StatusPill text={h.outcome} bg={ok ? "#d1fae5" : "#fef3c7"} fg={ok ? "#047857" : "#b45309"} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- OPERATOR: Ikhtisar ---------------- */

function IkhtisarView() {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        {METRICS.map((m, i) => (
          <div key={i} style={{ ...card, padding: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
              <span style={{ width: 34, height: 34, borderRadius: 9, background: m.iconBg, color: m.iconFg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800 }}>
                {m.glyph}
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#5c1c00", letterSpacing: "-0.01em" }}>{m.value}</div>
            <div style={{ fontSize: 12, color: "#9a8d82", fontWeight: 600, marginTop: 3 }}>{m.label}</div>
            <div style={{ fontSize: 11.5, color: "#357a5b", fontWeight: 600, marginTop: 7 }}>{m.delta}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
        <div style={{ ...card, padding: "18px 20px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 14 }}>Eskalasi terbaru</div>
          {CASES.map((c, i) => {
            const co = cn(c.consultant);
            const slaColor = c.priority === "tinggi" ? "#b91c1c" : "#b45309";
            return (
              <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i === CASES.length - 1 ? "none" : "1px solid #f2efeb" }}>
                <span style={{ display: "inline-flex", alignItems: "center", height: 22, padding: "0 9px", borderRadius: 999, background: co.bg, color: co.fg, fontSize: 10.5, fontWeight: 700, flex: "none" }}>
                  {co.short}
                </span>
                <span style={{ flex: 1, minWidth: 0, fontSize: 13, color: "#3f2a1c", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {c.question}
                </span>
                <span style={{ fontSize: 11.5, color: slaColor, fontWeight: 600, flex: "none" }}>{c.sla}</span>
              </div>
            );
          })}
        </div>
        <div style={{ ...card, padding: "18px 20px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 14 }}>Kesehatan basis regulasi</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <HealthBar label="Sumber aktif" value="142" valueColor="#5c1c00" pct="88%" barColor="#10b981" />
            <HealthBar label="Perlu ditinjau" value="5" valueColor="#b45309" pct="12%" barColor="#f59e0b" />
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", background: "#f3f6f4", border: "1px solid #dce8e0", borderRadius: 9 }}>
              <Check size={15} stroke="#357a5b" />
              <span style={{ fontSize: 11.5, color: "#357a5b", fontWeight: 600 }}>Pembaruan terakhir 12 Jun 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthBar({ label, value, valueColor, pct, barColor }: { label: string; value: string; valueColor: string; pct: string; barColor: string }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12.5, color: "#6e5d4e", fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 12.5, color: valueColor, fontWeight: 700 }}>{value}</span>
      </div>
      <div style={{ height: 8, borderRadius: 999, background: "#f3f1ed", overflow: "hidden" }}>
        <div style={{ width: pct, height: "100%", background: barColor, borderRadius: 999 }} />
      </div>
    </div>
  );
}

/* ---------------- OPERATOR: Regulasi ---------------- */

function RegulasiView() {
  const cols = "0.5fr 2.2fr 1fr 1fr 0.9fr";
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={sectionTitle}>Sumber regulasi terkurasi</span>
        <button className="h-primary" style={pillBtn}>
          <Plus size={15} sw={2.2} />
          Tambah sumber
        </button>
      </div>
      <div style={{ ...card, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", background: "#faf8f5", borderBottom: "1px solid #eceae6", ...th }}>
          <span>Jenis</span>
          <span>Judul</span>
          <span>Versi</span>
          <span>Diperbarui</span>
          <span>Status</span>
        </div>
        {SOURCES.map((s, i) => {
          const ok = s.status === "Aktif";
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", borderBottom: "1px solid #f2efeb", alignItems: "center" }}>
              <span style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 30, height: 22, padding: "0 8px", borderRadius: 6, background: "#fff5ee", color: "#b83800", fontSize: 10.5, fontWeight: 800, border: "1px solid #ffe5d3" }}>
                {s.type}
              </span>
              <span style={{ fontSize: 13, color: "#3f2a1c", fontWeight: 600, lineHeight: 1.4 }}>{s.title}</span>
              <span style={{ fontSize: 12, color: "#6e5d4e", fontFamily: mono }}>{s.version}</span>
              <span style={{ fontSize: 12.5, color: "#9a8d82" }}>{s.updated}</span>
              <StatusPill text={s.status} bg={ok ? "#d1fae5" : "#fef3c7"} fg={ok ? "#047857" : "#b45309"} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- OPERATOR: Pengguna ---------------- */

function PenggunaView() {
  const cols = "1.6fr 1fr 0.9fr";
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={sectionTitle}>Pengguna &amp; peran (RBAC)</span>
        <button className="h-primary" style={pillBtn}>
          <Plus size={15} sw={2.2} />
          Undang pengguna
        </button>
      </div>
      <div style={{ ...card, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", background: "#faf8f5", borderBottom: "1px solid #eceae6", ...th }}>
          <span>Pengguna</span>
          <span>Peran</span>
          <span>Status</span>
        </div>
        {USERS.map((u, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", borderBottom: "1px solid #f2efeb", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
              <Avatar initials={u.initials} bg={u.av} />
              <span style={{ display: "flex", flexDirection: "column", minWidth: 0, lineHeight: 1.3 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#5c1c00", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</span>
                <span style={{ fontSize: 11.5, color: "#9a8d82", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.email}</span>
              </span>
            </span>
            <span style={{ fontSize: 12.5, color: "#5c1c00", fontWeight: 600 }}>{u.role}</span>
            <StatusPill text={u.status} bg={u.ok ? "#d1fae5" : "#fef3c7"} fg={u.ok ? "#047857" : "#b45309"} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- OPERATOR: Konsultan ---------------- */

function KonsultanView() {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
      <ConsultantCard
        icon={<Scale size={24} />}
        iconBg="rgba(255,80,1,0.10)"
        iconFg="#ff5001"
        border="#ffe5d3"
        title="Konsultan Pajak AI"
        sub="PPh · PPN · faktur · kepatuhan"
        coverage="98 sumber pajak"
      />
      <ConsultantCard
        icon={<Calculator size={24} />}
        iconBg="rgba(37,99,235,0.10)"
        iconFg="#2563eb"
        border="#dbe6fb"
        title="Konsultan Akuntan AI"
        sub="PSAK · jurnal · laporan"
        coverage="44 standar PSAK"
      />
    </div>
  );
}

function ConsultantCard({
  icon,
  iconBg,
  iconFg,
  border,
  title,
  sub,
  coverage,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconFg: string;
  border: string;
  title: string;
  sub: string;
  coverage: string;
}) {
  return (
    <div style={{ background: "#fff", border: `1px solid ${border}`, borderRadius: 16, padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <span style={{ width: 46, height: 46, borderRadius: 12, background: iconBg, color: iconFg, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#5c1c00" }}>{title}</div>
          <div style={{ fontSize: 12, color: "#9a8d82" }}>{sub}</div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, height: 24, padding: "0 10px", borderRadius: 999, background: "#d1fae5", color: "#047857", fontSize: 11, fontWeight: 700 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#10b981" }} />
          Aktif
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <KV k="Cakupan basis" v={coverage} />
        <KV k="Sitasi wajib" v="Ya" />
        <KV k="Ambang eskalasi" v="Keyakinan < 70%" />
      </div>
      <button className="h-soft" style={{ width: "100%", height: 40, marginTop: 16, border: "1px solid #e7e9ee", background: "#fff", color: "#5c1c00", borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all .15s" }}>
        Konfigurasi
      </button>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: 12.5, color: "#9a8d82", fontWeight: 600 }}>{k}</span>
      <span style={{ fontSize: 12.5, color: "#5c1c00", fontWeight: 600 }}>{v}</span>
    </div>
  );
}

/* ---------------- OPERATOR: Roster ---------------- */

function RosterView() {
  const cols = "1.6fr 1.2fr 0.9fr 0.8fr";
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={sectionTitle}>Roster pakar bersertifikat</span>
        <button className="h-primary" style={pillBtn}>
          <Plus size={15} sw={2.2} />
          Tambah pakar
        </button>
      </div>
      <div style={{ ...card, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", background: "#faf8f5", borderBottom: "1px solid #eceae6", ...th }}>
          <span>Pakar</span>
          <span>Spesialisasi</span>
          <span>Beban</span>
          <span>Status</span>
        </div>
        {EXPERTS.map((e, i) => {
          const bg = e.avail === "free" ? "#d1fae5" : e.avail === "busy" ? "#fef3c7" : "#f1f5f9";
          const fg = e.avail === "free" ? "#047857" : e.avail === "busy" ? "#b45309" : "#64748b";
          const dot = e.avail === "free" ? "#10b981" : e.avail === "busy" ? "#f59e0b" : "#94a3b8";
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "13px 18px", borderBottom: "1px solid #f2efeb", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
                <Avatar initials={e.initials} gradient />
                <span style={{ display: "flex", flexDirection: "column", minWidth: 0, lineHeight: 1.3 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#5c1c00", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.name}</span>
                  <span style={{ fontSize: 11, color: "#9a8d82" }}>{e.cert}</span>
                </span>
              </span>
              <span style={{ fontSize: 12.5, color: "#6e5d4e" }}>{e.specialty}</span>
              <span style={{ fontSize: 12.5, color: "#5c1c00", fontWeight: 600 }}>{e.load}</span>
              <StatusPill text={e.status} bg={bg} fg={fg} dot={dot} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- OPERATOR: Audit ---------------- */

function AuditView() {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 28px 32px" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#5c1c00", marginBottom: 14 }}>Audit log</div>
      <div style={{ ...card, overflow: "hidden" }}>
        {AUDIT.map((a, i) => {
          const iconBg = a.kind === "warn" ? "#fffbeb" : a.kind === "ok" ? "#d1fae5" : "#eef2ff";
          const iconFg = a.kind === "warn" ? "#b45309" : a.kind === "ok" ? "#047857" : "#3730a3";
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 13, padding: "14px 18px", borderBottom: i === AUDIT.length - 1 ? "none" : "1px solid #f2efeb" }}>
              <span style={{ width: 30, height: 30, flex: "none", borderRadius: 8, background: iconBg, color: iconFg, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
                <Clock size={15} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, color: "#3f2a1c", lineHeight: 1.45 }}>
                  <b style={{ color: "#5c1c00", fontWeight: 700 }}>{a.actor}</b> {a.action}{" "}
                  <b style={{ color: "#5c1c00", fontWeight: 600 }}>{a.target}</b>
                </div>
                <div style={{ fontSize: 11.5, color: "#9a8d82", marginTop: 3 }}>{a.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
