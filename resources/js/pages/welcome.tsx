import { dashboard, login } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
                <meta
                    name="description"
                    content="AccessGrid - Template manajemen akses yang siap dipakai ulang di proyek Anda."
                />
            </Head>

            <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f5f7fb] via-white to-[#fff6f5] text-[#0d0f14] dark:from-[#070709] dark:via-[#0a0b0f] dark:to-[#0b0c10]">
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-[-10%] top-[-5%] h-64 w-64 rounded-full bg-[#0f766e]/15 blur-3xl" />
                    <div className="absolute right-[-6%] top-[18%] h-72 w-72 rounded-full bg-[#111928]/25 blur-3xl dark:bg-[#0f766e]/25" />
                    <div className="absolute bottom-[-14%] left-[20%] h-72 w-72 rounded-full bg-[#0f766e]/12 blur-3xl" />
                </div>

                <div className="relative mx-auto flex max-w-6xl flex-col px-6 pb-16 pt-10 lg:px-8 lg:pb-20 lg:pt-14">
                    <header className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f766e] text-base font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#0f766e]/30">
                                AG
                            </div>
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#0f766e]">AccessGrid Platform</p>
                                <p className="text-base text-[#0f172a] dark:text-[#e5e7eb]">Template akses untuk tim yang butuh kontrol rapi.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-[#475467] dark:text-[#caced6]">
                            <div className="hidden items-center gap-2 rounded-full border border-white/50 bg-white/70 px-3 py-2 shadow-sm backdrop-blur lg:flex dark:border-white/10 dark:bg-white/5">
                                <span className="h-2 w-2 rounded-full bg-[#12b76a]" />
                                <span className="font-medium text-[#111827] dark:text-[#e5e7eb]">Access status</span>
                                <span className="text-xs text-[#6b7280] dark:text-[#9ca3af]">Audit ready</span>
                            </div>
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-full bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/30 transition hover:-translate-y-[1px] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
                                >
                                    Buka Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={login()}
                                        className="rounded-full bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/30 transition hover:-translate-y-[1px] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href={login()}
                                        className="rounded-full border border-[#0f766e]/50 bg-white/60 px-4 py-2 text-sm font-semibold text-[#0f766e] shadow-sm backdrop-blur transition hover:-translate-y-[1px] hover:border-[#0f766e] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] dark:border-white/15 dark:bg-white/5 dark:text-white"
                                    >
                                        Coba Sekarang
                                    </Link>
                                </div>
                            )}
                        </div>
                    </header>

                    <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-sm font-medium text-[#0f172a] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white">
                                <span className="rounded-full bg-[#0f766e]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#0f766e]">
                                    Access-first
                                </span>
                                <span>Role, approval, dan audit log dalam satu ruang kerja.</span>
                            </div>

                            <div className="space-y-4">
                                <h1 className="text-3xl font-semibold leading-tight text-[#0b1220] sm:text-4xl lg:text-5xl dark:text-white">
                                    Kendalikan akses proyek dengan tampilan yang rapi, cepat, dan aman.
                                </h1>
                                <p className="max-w-3xl text-lg leading-7 text-[#4b5563] dark:text-[#cbd5e1]">
                                    AccessGrid membantu tim mengelola role, approval, dan audit trail dalam satu alur. Template ini siap dipakai ulang di proyek berikutnya dengan struktur yang fleksibel.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={auth.user ? dashboard() : login()}
                                    className="inline-flex items-center justify-center rounded-full bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e]/30 transition hover:-translate-y-[1px] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
                                >
                                    {auth.user ? 'Masuk Dashboard' : 'Mulai Sekarang'}
                                </Link>
                                <a
                                    href="#modules"
                                    className="inline-flex items-center justify-center rounded-full border border-[#0f766e]/50 bg-white/70 px-6 py-3 text-sm font-semibold text-[#0f766e] shadow-sm backdrop-blur transition hover:-translate-y-[1px] hover:border-[#0f766e] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] dark:border-white/15 dark:bg-white/5 dark:text-white"
                                >
                                    Lihat Modul Unggulan
                                </a>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                {[
                                    { title: 'Implementasi', value: '< 2 hari', note: 'Struktur akses siap untuk dipakai ulang.' },
                                    { title: 'Audit Ready', value: '100%', note: 'Jejak perubahan izin terekam rapi.' },
                                    { title: 'Respon', value: '180ms', note: 'Navigasi cepat untuk admin & reviewer.' },
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl border border-white/60 bg-white/80 px-4 py-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
                                    >
                                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7280] dark:text-[#9ca3af]">
                                            {item.title}
                                        </p>
                                        <p className="mt-2 text-2xl font-semibold text-[#0b1220] dark:text-white">
                                            {item.value}
                                        </p>
                                        <p className="mt-1 text-sm text-[#4b5563] dark:text-[#cbd5e1]">{item.note}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-xl shadow-[#111827]/5 backdrop-blur dark:border-white/10 dark:bg-white/5">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7280] dark:text-[#9ca3af]">
                                        Ringkasan Akses
                                    </p>
                                    <span className="rounded-full bg-[#0f766e]/10 px-3 py-1 text-xs font-semibold text-[#0f766e]">Realtime</span>
                                </div>
                                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-white/60 bg-white px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                                        <p className="text-sm font-medium text-[#6b7280] dark:text-[#9ca3af]">Login Aktif</p>
                                        <p className="mt-2 text-3xl font-semibold text-[#0b1220] dark:text-white">96%</p>
                                        <p className="text-xs text-[#4b5563] dark:text-[#cbd5e1]">Akses sehat di jam kerja.</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/60 bg-white px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                                        <p className="text-sm font-medium text-[#6b7280] dark:text-[#9ca3af]">Perubahan Izin</p>
                                        <p className="mt-2 text-3xl font-semibold text-[#0b1220] dark:text-white">18</p>
                                        <p className="text-xs text-[#4b5563] dark:text-[#cbd5e1]">Update role & akses hari ini.</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/60 bg-white px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                                        <p className="text-sm font-medium text-[#6b7280] dark:text-[#9ca3af]">Permintaan Pending</p>
                                        <p className="mt-2 text-3xl font-semibold text-[#0b1220] dark:text-white">6</p>
                                        <p className="text-xs text-[#4b5563] dark:text-[#cbd5e1]">Menunggu review admin.</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/60 bg-white px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                                        <p className="text-sm font-medium text-[#6b7280] dark:text-[#9ca3af]">Role Terdefinisi</p>
                                        <p className="mt-2 text-3xl font-semibold text-[#0b1220] dark:text-white">24</p>
                                        <p className="text-xs text-[#4b5563] dark:text-[#cbd5e1]">Struktur akses siap digunakan.</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                id="modules"
                                className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-md backdrop-blur dark:border-white/10 dark:bg-white/5"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-semibold text-[#0f172a] dark:text-white">Modul unggulan untuk akses</p>
                                    <span className="text-xs font-medium text-[#6b7280] dark:text-[#9ca3af]">Roles | Approval | Audit</span>
                                </div>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {[
                                        {
                                            title: 'Role Matrix',
                                            desc: 'Susun peran dan izin dengan struktur yang mudah dipantau.',
                                        },
                                        {
                                            title: 'Approval Flow',
                                            desc: 'Atur alur persetujuan untuk akses baru atau perubahan role.',
                                        },
                                        {
                                            title: 'Audit Log',
                                            desc: 'Jejak aktivitas admin tercatat otomatis dan siap direview.',
                                        },
                                        {
                                            title: 'Access Catalog',
                                            desc: 'Daftar modul, endpoint, dan sumber daya yang dapat diakses.',
                                        },
                                    ].map((item) => (
                                        <div
                                            key={item.title}
                                            className="group rounded-2xl border border-transparent bg-white/70 p-4 shadow-sm transition hover:-translate-y-[2px] hover:border-[#0f766e]/30 hover:shadow-md dark:bg-white/5"
                                        >
                                            <p className="text-base font-semibold text-[#0b1220] group-hover:text-[#0f766e] dark:text-white">
                                                {item.title}
                                            </p>
                                            <p className="mt-1 text-sm text-[#4b5563] dark:text-[#cbd5e1]">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 rounded-3xl border border-white/60 bg-[#0f172a] px-6 py-8 shadow-xl shadow-[#0b1220]/25 backdrop-blur lg:px-10 dark:border-white/5 dark:bg-[#111827]">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="max-w-3xl space-y-2">
                                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#0f766e]">Siap dipakai ulang?</p>
                                <p className="text-xl font-semibold text-white lg:text-2xl">
                                    Bangun kontrol akses yang konsisten tanpa harus merancang ulang dari nol.
                                </p>
                                <p className="text-sm text-[#cbd5e1]">
                                    Template ini siap diadaptasi untuk kebutuhan role, approval, dan audit di proyek berikutnya.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={auth.user ? dashboard() : login()}
                                    className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0f766e] shadow-lg shadow-black/20 transition hover:-translate-y-[1px] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    {auth.user ? 'Masuk Sekarang' : 'Jadwalkan Demo'}
                                </Link>
                                <Link
                                    href={login()}
                                    className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-[1px] hover:border-white/60"
                                >
                                    Lihat Contoh Data
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

