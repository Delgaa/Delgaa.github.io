import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { useLanguage } from '../hooks/useLanguage';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FormContact({ onClose }) {
    const { t } = useLanguage();
    const [state, handleSubmit] = useForm("mwvveeqg");
    const [fieldErrors, setFieldErrors] = useState({});
    const formErrors = state.errors?.getFormErrors?.() ?? [];

    const clearFieldError = (field) => {
        if (!fieldErrors[field]) return;
        setFieldErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const onFormSubmit = (e) => {
        const formData = new FormData(e.currentTarget);
        const name = String(formData.get('name') ?? '').trim();
        const email = String(formData.get('email') ?? '').trim();
        const subject = String(formData.get('subject') ?? '').trim();
        const message = String(formData.get('message') ?? '').trim();

        const nextErrors = {};
        if (!name) nextErrors.name = 'nameRequired';
        if (!email) {
            nextErrors.email = 'emailRequired';
        } else if (!EMAIL_REGEX.test(email)) {
            nextErrors.email = 'emailInvalid';
        }
        if (!subject) nextErrors.subject = 'subjectRequired';
        if (!message) nextErrors.message = 'messageRequired';

        const errorKeys = Object.keys(nextErrors);
        if (errorKeys.length > 0) {
            e.preventDefault();
            setFieldErrors(nextErrors);
            e.currentTarget.elements[errorKeys[0]]?.focus();
            return;
        }

        setFieldErrors({});
        handleSubmit(e);
    };

    const getInputClassName = (field, extra = '') =>
        `w-full px-4 py-2.5 rounded-xl bg-background border text-foreground focus:outline-none focus:ring-2 transition-all placeholder:text-muted-foreground ${
            fieldErrors[field]
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30'
                : 'border-input focus:ring-blue-500/40 focus:border-blue-500'
        }${extra ? ` ${extra}` : ''}`;

    if (state.succeeded) {
        return (
            <div
                role="status"
                aria-live="polite"
                className="w-full max-w-lg mx-auto bg-card border border-border/70 p-8 rounded-2xl shadow-2xl space-y-5 backdrop-blur-md flex flex-col items-center justify-center min-h-80"
            >
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center">
                    <svg aria-hidden="true" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 id="contact-modal-title" className="text-2xl font-bold text-foreground text-center">{t.form.successTitle}</h3>
                <p className="text-muted-foreground text-center">{t.form.successMessage}</p>
                <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 transition-all"
                >
                    {t.form.close}
                </button>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={onFormSubmit} className="w-full max-w-lg mx-auto bg-card border border-border/70 p-7 sm:p-8 rounded-2xl shadow-2xl space-y-6 backdrop-blur-md">
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="border-b border-border/60 pb-4 text-center space-y-1">
                <h3 id="contact-modal-title" className="text-xl font-bold text-foreground">{t.form.title}</h3>
                <p className="text-xs text-muted-foreground">{t.form.subtitle}</p>
            </div>

            {formErrors.length > 0 && (
                <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm text-center">
                    {t.form.errorGeneral}
                </div>
            )}

            <div className="space-y-4">
                <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-sm font-medium text-foreground">{t.form.fields.name}</label>
                    <input
                        id="name"
                        name="name"
                        required
                        type="text"
                        maxLength={100}
                        autoComplete="name"
                        placeholder={t.form.placeholders.name}
                        aria-invalid={fieldErrors.name ? "true" : undefined}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                        onChange={() => clearFieldError('name')}
                        className={getInputClassName('name')}
                    />
                    {fieldErrors.name && (
                        <p id="name-error" role="alert" className="text-xs text-red-500 mt-1">
                            {t.form.validation?.[fieldErrors.name]}
                        </p>
                    )}
                    <ValidationError prefix={t.form.fields.name} field="name" errors={state.errors} className="text-red-500 text-xs" />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-medium text-foreground">{t.form.fields.email}</label>
                    <input
                        id="email"
                        name="email"
                        required
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder={t.form.placeholders.email}
                        aria-invalid={fieldErrors.email ? "true" : undefined}
                        aria-describedby={fieldErrors.email ? "email-error" : undefined}
                        onChange={() => clearFieldError('email')}
                        className={getInputClassName('email')}
                    />
                    {fieldErrors.email && (
                        <p id="email-error" role="alert" className="text-xs text-red-500 mt-1">
                            {t.form.validation?.[fieldErrors.email]}
                        </p>
                    )}
                    <ValidationError prefix={t.form.fields.email} field="email" errors={state.errors} className="text-red-500 text-xs" />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground">{t.form.fields.subject}</label>
                    <input
                        id="subject"
                        name="subject"
                        required
                        type="text"
                        maxLength={150}
                        placeholder={t.form.placeholders.subject}
                        aria-invalid={fieldErrors.subject ? "true" : undefined}
                        aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
                        onChange={() => clearFieldError('subject')}
                        className={getInputClassName('subject')}
                    />
                    {fieldErrors.subject && (
                        <p id="subject-error" role="alert" className="text-xs text-red-500 mt-1">
                            {t.form.validation?.[fieldErrors.subject]}
                        </p>
                    )}
                    <ValidationError prefix={t.form.fields.subject} field="subject" errors={state.errors} className="text-red-500 text-xs" />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-sm font-medium text-foreground">{t.form.fields.message}</label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        rows="4"
                        maxLength={2000}
                        placeholder={t.form.placeholders.message}
                        aria-invalid={fieldErrors.message ? "true" : undefined}
                        aria-describedby={fieldErrors.message ? "message-error" : undefined}
                        onChange={() => clearFieldError('message')}
                        className={getInputClassName('message', 'resize-none')}
                    />
                    {fieldErrors.message && (
                        <p id="message-error" role="alert" className="text-xs text-red-500 mt-1">
                            {t.form.validation?.[fieldErrors.message]}
                        </p>
                    )}
                    <ValidationError prefix={t.form.fields.message} field="message" errors={state.errors} className="text-red-500 text-xs" />
                </div>
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    disabled={state.submitting}
                    className="flex-1 py-2.5 rounded-xl border border-border/70 text-foreground font-medium hover:bg-accent transition-colors disabled:opacity-50"
                >
                    {t.form.cancel}
                </button>
                <button
                    type="submit"
                    disabled={state.submitting}
                    className="flex-1 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {state.submitting ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                            {t.form.sending}
                        </>
                    ) : t.form.submit}
                </button>
            </div>
        </form>
    );
}

export default FormContact;
