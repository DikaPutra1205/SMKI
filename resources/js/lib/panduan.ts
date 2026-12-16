export type PanduanRole = 'superadmin' | 'admin_kepatuhan' | 'koordinator_smki' | 'auditor' | 'pic';

export interface PanduanVideo {
    videoId: string;
    title: string;
    description?: string;
}

const V = {
    picChecklist: { videoId: 'x-9J0CJovN0', title: 'PIC - Checklist' },
    picTemuan: { videoId: 'PlauE7ni-Hs', title: 'PIC - Menangani Temuan' },
    akChecklist: { videoId: 'vAeUaptMWfI', title: 'Admin Kepatuhan - Checklist' },
    akVerifikasiChecklist: { videoId: 'tdtj02KNyfE', title: 'Admin Kepatuhan - Verifikasi Checklist' },
    manajemenKontrol: { videoId: 'm9G2TqBnPPk', title: 'Manajemen Kontrol' },
    akCatatTemuan: { videoId: 'bGOdCR_QUwU', title: 'Admin Kepatuhan - Catat Temuan' },
    akVerifikasiTemuan: { videoId: 'G7PAOPjez50', title: 'Admin Kepatuhan - Verifikasi Temuan' },
    akRisiko: { videoId: '3-J2ncYhwzs', title: 'Admin Kepatuhan - Risiko' },
    dashboardLaporan: { videoId: 'yzXPIdExLjI', title: 'Dashboard - Unduh Laporan' },
} satisfies Record<string, PanduanVideo>;

const ADMIN_KEPATUHAN: PanduanVideo[] = [
    V.akChecklist,
    V.akVerifikasiChecklist,
    V.manajemenKontrol,
    V.akCatatTemuan,
    V.akVerifikasiTemuan,
    V.akRisiko,
    V.dashboardLaporan,
];

const PIC: PanduanVideo[] = [V.picChecklist, V.picTemuan, V.akRisiko, V.dashboardLaporan];

const REVIEWER: PanduanVideo[] = [V.akVerifikasiChecklist, V.akVerifikasiTemuan, V.akRisiko, V.dashboardLaporan];

export const PANDUAN_VIDEOS: Record<PanduanRole, PanduanVideo[]> = {
    superadmin: ADMIN_KEPATUHAN.filter((v) => v !== V.akVerifikasiChecklist),
    admin_kepatuhan: ADMIN_KEPATUHAN,
    koordinator_smki: REVIEWER,
    auditor: REVIEWER,
    pic: PIC,
};

export function getVideosForRole(role?: string): PanduanVideo[] {
    if (!role) return [];
    return PANDUAN_VIDEOS[role as PanduanRole] ?? [];
}

export const PANDUAN_PDF_URL = 'https://pnjqztdrydtgxlnfmfms.supabase.co/storage/v1/object/public/panduan/PanduanSMKI%202.pdf';
