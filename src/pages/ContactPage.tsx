import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUDGET_RANGE_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  SERVICE_NEEDED_OPTIONS,
} from '../data/astrocore';
import {
  createInitialContactValues,
  normalizeInquiryPayload,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactValidation';

interface ContactPageProps {
  preselectedService?: string;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>(() =>
    createInitialContactValues(preselectedService)
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<ContactFormValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        serviceNeeded: preselectedService,
      }));
      setErrors((prev) => ({ ...prev, serviceNeeded: undefined }));
      setSubmittedInquiry(null);
    }
  }, [preselectedService]);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const payload = normalizeInquiryPayload(values);
    setErrors({});
    setSubmittedInquiry(payload);
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setValues(createInitialContactValues(preselectedService));
    setErrors({});
  };

  const inputClass =
    'w-full rounded-lg border border-white/15 bg-[#090D18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25';

  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* Contact Hero */}
      <section className="relative bg-gradient-to-b from-[#06080E] via-[#080C17] to-[#0A0F1D] py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.14),_transparent_58%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-blue-400">
              Start Your Project
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance">
              Let&apos;s Build Your Digital Growth Engine.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Have a project, problem, or idea? Tell AstroCore what you need and
              let&apos;s figure out the right solution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Contact Details */}
      <section className="bg-gradient-to-b from-[#0A0F1D] via-[#080C17] to-[#05070C] py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Details Column */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-7 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Contact Details
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Reach AstroCore directly through your preferred channel.
                  </p>
                </div>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-blue-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-white">Email</dt>
                      <dd className="text-slate-300 mt-0.5">
                        [Your Email Address]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-blue-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-white">Phone</dt>
                      <dd className="text-slate-300 mt-0.5">
                        [Your Phone Number]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-blue-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-white">Location</dt>
                      <dd className="text-slate-300 mt-0.5">
                        [Your Business Location]
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-blue-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-white">
                        Business Hours
                      </dt>
                      <dd className="text-slate-300 mt-0.5">
                        [Your Business Hours]
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-5 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-white mb-2">
                    Social Media
                  </h3>
                  <p className="text-sm text-slate-300">
                    Instagram | Facebook | LinkedIn | TikTok
                  </p>
                </div>
              </div>
            </aside>

            {/* Contact Form Column */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-7 sm:p-10">
                {submittedInquiry ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-start gap-4">
                      <CheckCircle2
                        className="w-7 h-7 text-blue-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-display text-2xl font-bold text-white">
                          Inquiry Received
                        </h2>
                        <p className="mt-1 text-base text-slate-300">
                          Thank you, {submittedInquiry.fullName}. Your project
                          inquiry for{' '}
                          <span className="font-semibold text-white">
                            {submittedInquiry.serviceNeeded}
                          </span>{' '}
                          has been prepared.
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-b border-white/10 py-6">
                      <h3 className="text-sm font-semibold text-white mb-4">
                        Inquiry Summary
                      </h3>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-slate-400">Full Name</dt>
                          <dd className="font-medium text-white mt-0.5">
                            {submittedInquiry.fullName}
                          </dd>
                        </div>
                        {submittedInquiry.businessName && (
                          <div>
                            <dt className="text-slate-400">Business Name</dt>
                            <dd className="font-medium text-white mt-0.5">
                              {submittedInquiry.businessName}
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt className="text-slate-400">Email Address</dt>
                          <dd className="font-medium text-white mt-0.5">
                            {submittedInquiry.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-400">Service Needed</dt>
                          <dd className="font-medium text-white mt-0.5">
                            {submittedInquiry.serviceNeeded}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-400">Budget Range</dt>
                          <dd className="font-medium text-white mt-0.5">
                            {submittedInquiry.budgetRange}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-400">
                            Preferred Contact Method
                          </dt>
                          <dd className="font-medium text-white mt-0.5">
                            {submittedInquiry.preferredContactMethod}
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-4 pt-4 border-t border-white/10 text-sm">
                        <dt className="text-slate-400">Project Details</dt>
                        <dd className="font-medium text-white mt-1 whitespace-pre-line">
                          {submittedInquiry.projectDetails}
                        </dd>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 rounded-lg transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">
                        Project Inquiry Form
                      </h2>
                      <p className="mt-1 text-sm text-slate-300">
                        Share a few details about your goals and we&apos;ll
                        recommend the best next step.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Full Name <span className="text-blue-400">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          required
                          value={values.fullName}
                          onChange={(e) =>
                            handleFieldChange('fullName', e.target.value)
                          }
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          className={inputClass}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs font-medium text-rose-400">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-business-name"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Business Name
                        </label>
                        <input
                          id="contact-business-name"
                          name="businessName"
                          type="text"
                          value={values.businessName}
                          onChange={(e) =>
                            handleFieldChange('businessName', e.target.value)
                          }
                          placeholder="Company or brand name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Email Address <span className="text-blue-400">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={values.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) =>
                            handleFieldChange('phone', e.target.value)
                          }
                          placeholder="+1 (555) 000-0000"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service-needed"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Service Needed{' '}
                          <span className="text-blue-400">*</span>
                        </label>
                        <select
                          id="contact-service-needed"
                          name="serviceNeeded"
                          required
                          value={values.serviceNeeded}
                          onChange={(e) =>
                            handleFieldChange('serviceNeeded', e.target.value)
                          }
                          aria-invalid={Boolean(errors.serviceNeeded)}
                          className={inputClass}
                        >
                          <option value="" className="bg-[#090D18] text-slate-300">
                            Select a service...
                          </option>
                          {SERVICE_NEEDED_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="bg-[#090D18] text-white"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.serviceNeeded && (
                          <p className="mt-1.5 text-xs font-medium text-rose-400">
                            {errors.serviceNeeded}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-website-url"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Website URL
                        </label>
                        <input
                          id="contact-website-url"
                          name="websiteUrl"
                          type="url"
                          value={values.websiteUrl}
                          onChange={(e) =>
                            handleFieldChange('websiteUrl', e.target.value)
                          }
                          placeholder="https://yourbusiness.com"
                          aria-invalid={Boolean(errors.websiteUrl)}
                          className={inputClass}
                        />
                        {errors.websiteUrl && (
                          <p className="mt-1.5 text-xs font-medium text-rose-400">
                            {errors.websiteUrl}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget-range"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Budget Range
                        </label>
                        <select
                          id="contact-budget-range"
                          name="budgetRange"
                          value={values.budgetRange}
                          onChange={(e) =>
                            handleFieldChange('budgetRange', e.target.value)
                          }
                          className={inputClass}
                        >
                          <option value="" className="bg-[#090D18] text-slate-300">
                            Select budget range...
                          </option>
                          {BUDGET_RANGE_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="bg-[#090D18] text-white"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-preferred-method"
                          className="block text-sm font-medium text-slate-200 mb-1.5"
                        >
                          Preferred Contact Method
                        </label>
                        <select
                          id="contact-preferred-method"
                          name="preferredContactMethod"
                          value={values.preferredContactMethod}
                          onChange={(e) =>
                            handleFieldChange(
                              'preferredContactMethod',
                              e.target.value
                            )
                          }
                          className={inputClass}
                        >
                          {CONTACT_METHOD_OPTIONS.map((option) => (
                            <option
                              key={option}
                              value={option}
                              className="bg-[#090D18] text-white"
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-project-details"
                        className="block text-sm font-medium text-slate-200 mb-1.5"
                      >
                        Project Details <span className="text-blue-400">*</span>
                      </label>
                      <textarea
                        id="contact-project-details"
                        name="projectDetails"
                        rows={4}
                        required
                        value={values.projectDetails}
                        onChange={(e) =>
                          handleFieldChange('projectDetails', e.target.value)
                        }
                        placeholder="Tell us about your business, what you want to improve, and your timeline..."
                        aria-invalid={Boolean(errors.projectDetails)}
                        className={inputClass}
                      />
                      {errors.projectDetails && (
                        <p className="mt-1.5 text-xs font-medium text-rose-400">
                          {errors.projectDetails}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send My Inquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
