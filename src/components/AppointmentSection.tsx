import React, { useState } from 'react';
import { CalendarCheck, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';

interface BookingFormState {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  date: string;
  preferredTime: string;
  service: string;
  message: string;
}

const INITIAL_STATE: BookingFormState = {
  parentName: '',
  phone: '',
  email: '',
  petName: '',
  petType: 'Dog',
  date: '',
  preferredTime: 'Morning (08:00 – 11:30)',
  service: VETERINARY_SERVICES[0].title,
  message: '',
};

export function AppointmentSection({ id = 'book-appointment' }: { id?: string }) {
  const [form, setForm] = useState<BookingFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.parentName.trim()) next.parentName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7)
      next.phone = 'Please enter a valid contact number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address.';
    if (!form.petName.trim()) next.petName = 'Please enter your pet’s name.';
    if (!form.date) next.date = 'Please choose a preferred date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `KST-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationRef(refCode);
  };

  const handleReset = () => {
    setConfirmationRef(null);
    setForm(INITIAL_STATE);
    setErrors({});
  };

  return (
    <section id={id} className="bg-[#E58D76] text-[#123F46] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#123F46]/80">
                Appointments & Clinical Triage
              </p>
              <h2 className="font-display text-4xl lg:text-5xl leading-[1.08] text-[#123F46]">
                Let’s Make Their Tomorrow <span className="italic">Healthier.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#123F46]/90 max-w-md">
                Reserve an unhurried 40-minute consultation, preventive diagnostic panel, or surgical
                evaluation. Our care coordinator confirms exact arrival suites within two business hours.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#123F46]/20">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#123F46]/80">
                Direct Care Channels
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-between px-5 py-4 rounded-2xl bg-[#123F46] text-[#F8F7F1] hover:bg-[#0C2B30] transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Phone className="w-4 h-4 text-[#E58D76]" />
                    <span>Click-to-Call Reception</span>
                  </span>
                  <span className="font-mono-tabular text-sm text-[#F2E4AD]">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-4 rounded-2xl bg-[#F8F7F1] text-[#123F46] hover:bg-[#E2EFEC] transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <MessageCircle className="w-4 h-4 text-[#123F46]" />
                    <span>Message via WhatsApp</span>
                  </span>
                  <span className="text-xs font-medium text-[#123F46]/75">Fast Triage</span>
                </a>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#123F46]/10 border border-[#123F46]/15 text-sm space-y-1">
              <p className="font-semibold text-[#123F46]">Urgent Medical Situation?</p>
              <p className="text-[#123F46]/85">
                Call our 24/7 Emergency Triage Line at{' '}
                <a href={CLINIC_INFO.emergencyHref} className="font-mono-tabular underline font-semibold">
                  {CLINIC_INFO.emergencyDisplay}
                </a>{' '}
                before arriving so we can prepare an oxygen bay.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-[#F8F7F1] text-[#252D2E] rounded-3xl p-7 sm:p-10 shadow-sm">
            {confirmationRef ? (
              <div className="py-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-[#E2EFEC] text-[#123F46] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#123F46]/70">
                    Appointment Request Received
                  </p>
                  <h3 className="font-display text-3xl text-[#123F46]">
                    Thank you, {form.parentName}. We’re ready to care for {form.petName}.
                  </h3>
                  <p className="text-sm text-[#252D2E]/80 leading-relaxed max-w-lg">
                    Your booking request for <span className="font-semibold">{form.service}</span> on{' '}
                    <span className="font-mono-tabular font-semibold">{form.date}</span> ({form.preferredTime})
                    has been logged. Reference number:{' '}
                    <span className="font-mono-tabular font-semibold text-[#123F46]">
                      {confirmationRef}
                    </span>
                    .
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#E2EFEC] text-xs text-[#123F46] space-y-1">
                  <p className="font-semibold">Next Step</p>
                  <p>
                    Our nursing desk will reach out via {form.phone} or {form.email} shortly to confirm your
                    species-separated arrival suite.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold hover:bg-[#0C2B30] transition-colors"
                >
                  Schedule Another Visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#123F46]/10">
                  <h3 className="font-display text-2xl text-[#123F46]">Request an Appointment</h3>
                  <span className="text-xs text-[#252D2E]/65">40-min standard visits</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="parentName" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Pet Parent Name
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => handleChange('parentName', e.target.value)}
                      placeholder="e.g., Elena Chen"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-xs text-[#9A3412]">{errors.parentName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="(503) 555-0142"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#9A3412]">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#9A3412]">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="petName" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Pet Name
                    </label>
                    <input
                      id="petName"
                      type="text"
                      value={form.petName}
                      onChange={(e) => handleChange('petName', e.target.value)}
                      placeholder="e.g., Milo"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    />
                    {errors.petName && <p className="mt-1 text-xs text-[#9A3412]">{errors.petName}</p>}
                  </div>

                  <div>
                    <label htmlFor="petType" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Pet Type
                    </label>
                    <select
                      id="petType"
                      value={form.petType}
                      onChange={(e) => handleChange('petType', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Small Mammal">Small Mammal</option>
                      <option value="Multiple Pets">Multiple Pets</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    >
                      {VETERINARY_SERVICES.map((svc) => (
                        <option key={svc.slug} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Appointment Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      value={form.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    />
                    {errors.date && <p className="mt-1 text-xs text-[#9A3412]">{errors.date}</p>}
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                      Preferred Time
                    </label>
                    <select
                      id="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => handleChange('preferredTime', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                    >
                      <option value="Morning (08:00 – 11:30)">Morning (08:00 – 11:30)</option>
                      <option value="Midday (11:30 – 15:00)">Midday (11:30 – 15:00)</option>
                      <option value="Afternoon (15:00 – 19:30)">Afternoon (15:00 – 19:30)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#123F46] mb-1.5">
                    Additional Message or Symptoms (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share any symptoms, prior medical history, or comfort preferences (e.g., feline anxiety)..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#123F46]/20 text-sm focus:outline-none focus:border-[#123F46]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold hover:bg-[#0C2B30] transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#E58D76]" />
                  <span>Schedule an Appointment</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
