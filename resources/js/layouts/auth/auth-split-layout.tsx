import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthSplitLayoutProps {
    title: string;
    description: string;
    sideTitle?: string;
    sideHeadline?: string;
    sideDescription?: string;
}

export default function AuthSplitLayout({
    children,
    title,
    description,
    sideTitle = 'ACCESS',
    sideHeadline = 'AccessGrid Console',
    sideDescription = 'Unified control for roles, approvals, and system access in one workspace.',
}: PropsWithChildren<AuthSplitLayoutProps>) {
    return (
        <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#0b1116] px-6 py-10 font-[var(--font-auth-sans)] text-white">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16)_0%,_transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(15,118,110,0.25)_0%,_transparent_60%)]" />
            </div>

            <div className="relative w-full max-w-5xl">
                <div className="grid overflow-hidden rounded-[32px] bg-white text-slate-900 shadow-[0_40px_120px_-70px_rgba(15,23,42,0.8)] md:min-h-[520px] md:grid-cols-[1.05fr_1fr]">
                    <div className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(140deg,#0b1217_0%,#0f766e_50%,#0b5f54_100%)] px-8 py-10 md:px-10">
                        <div className="pointer-events-none absolute inset-0">
                            <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-white/10" />
                            <div className="absolute bottom-10 right-10 h-24 w-24 rounded-full bg-white/18" />
                            <div className="absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-white/10" />
                        </div>

                        <div className="relative z-10 flex items-center gap-3">
                            <Link href={home()} className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                                    <AppLogoIcon className="h-5 w-auto text-white" />
                                </div>
                                <span className="text-sm font-semibold tracking-wide text-white/90">
                                    AccessGrid
                                </span>
                            </Link>
                        </div>

                        <div className="relative z-10 mt-10 space-y-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/75">
                                {sideTitle}
                            </p>
                            <h2 className="text-3xl font-[var(--font-auth-display)] font-semibold leading-tight text-white md:text-4xl">
                                {sideHeadline}
                            </h2>
                            <p className="max-w-sm text-sm text-white/75">
                                {sideDescription}
                            </p>
                        </div>

                        <div className="relative z-10 mt-10 text-xs text-white/65">
                            Secure access for teams across every region.
                        </div>
                    </div>

                    <div className="relative flex flex-col justify-center px-8 py-10 text-slate-700 md:px-10">
                        <div className="space-y-2">
                            <h1 className="text-2xl font-[var(--font-auth-display)] font-semibold text-slate-900 md:text-3xl">
                                {title}
                            </h1>
                            <p className="text-sm text-slate-500">
                                {description}
                            </p>
                        </div>
                        <div className="mt-6">{children}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
