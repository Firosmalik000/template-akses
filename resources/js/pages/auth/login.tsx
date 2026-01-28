import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthSplitLayout from '@/layouts/auth/auth-split-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { Form, Head } from '@inertiajs/react';
import { Mail, Lock, ChevronRight } from 'lucide-react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: LoginProps) {
    return (
        <AuthSplitLayout
            title="Sign in"
            description="Welcome back! Please enter your details."
            sideTitle="WELCOME"
            sideHeadline="AccessGrid Console"
            sideDescription="Centralize roles, approvals, and secure access from one dashboard."
        >
            <Head title="Log in" />

            {status && (
                <div className="mb-6 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] animate-in fade-in slide-in-from-top-2 duration-300">
                    {status}
                </div>
            )}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-5">
                            <div className="grid gap-2.5 group/input">
                                <Label
                                    htmlFor="email"
                                    className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2"
                                >
                                    <Mail className="h-4 w-4 text-[#0f766e]" />
                                    Email address
                                </Label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="email@example.com"
                                        className="h-11 rounded-xl border border-transparent bg-slate-100 px-10 text-sm text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 placeholder:text-slate-400 focus-visible:border-[#0f766e]/40 focus-visible:ring-2 focus-visible:ring-[#0f766e]/20"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2.5 group/input">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="password"
                                        className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2"
                                    >
                                        <Lock className="h-4 w-4 text-[#0f766e]" />
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="text-xs font-semibold text-slate-500 hover:text-[#0f766e] transition-colors duration-200"
                                            tabIndex={5}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="h-11 rounded-xl border border-transparent bg-slate-100 px-10 text-sm text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 placeholder:text-slate-400 focus-visible:border-[#0f766e]/40 focus-visible:ring-2 focus-visible:ring-[#0f766e]/20"
                                    />
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3 py-1 group/check">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-slate-300 shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition-all duration-200 data-[state=checked]:bg-[#0f766e] data-[state=checked]:border-[#0f766e]"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="text-sm font-medium text-slate-600 cursor-pointer select-none transition-colors duration-200 group-hover/check:text-slate-900"
                                >
                                    Keep me signed in
                                </Label>
                            </div>

                            <div className="relative group/button pt-2">
                                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#0f766e]/40 via-[#0f766e]/20 to-transparent opacity-70 blur-xl transition-all duration-300 group-hover/button:opacity-100" />
                                <Button
                                    type="submit"
                                    className="relative flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0f766e] via-[#0f766e] to-[#0b5f54] text-sm font-semibold text-white shadow-[0_18px_40px_-22px_rgba(15,118,110,0.55)] transition-all duration-300 hover:translate-y-[-1px] hover:shadow-[0_22px_50px_-24px_rgba(15,118,110,0.7)] active:translate-y-0 active:shadow-[0_12px_30px_-20px_rgba(15,118,110,0.5)]"
                                    tabIndex={4}
                                    disabled={processing}
                                    data-test="login-button"
                                >
                                    {processing && <Spinner className="h-4 w-4" />}
                                    <span>{processing ? 'Signing in...' : 'Sign in'}</span>
                                    {!processing && <ChevronRight className="h-4 w-4" />}
                                </Button>
                            </div>
                        </div>
                        {canRegister && (
                            <div className="text-center text-xs text-slate-500">
                                Don't have an account?{' '}
                                <TextLink
                                    href={register()}
                                    tabIndex={6}
                                    className="font-semibold text-[#0f766e] hover:text-[#0b5f54] transition-colors duration-200"
                                >
                                    Sign up
                                </TextLink>
                            </div>
                        )}
                    </>
                )}
            </Form>
        </AuthSplitLayout>
    );
}
