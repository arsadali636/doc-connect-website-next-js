'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MessageSquare, Phone, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['doctor', 'hospital', 'other']),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { role: 'doctor' },
  });

  const onSubmit = async (data: ContactForm) => {
    // In production: integrate with a form service (e.g., Resend, Formspree)
    // For now: simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.info('Form submission:', data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card p-10 text-center flex flex-col items-center gap-4">
        <div className="w-16 h-16 bg-[#D1FAE5] rounded-full flex items-center justify-center">
          <CheckCircle2 size={32} className="text-[#12B76A]" />
        </div>
        <h3 className="text-xl font-bold text-[#101828]">Message Sent!</h3>
        <p className="text-[#667085] max-w-sm">
          Thank you for reaching out to DocConnect Pro. We&apos;ll get back to
          you as soon as possible.
        </p>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full px-4 py-3 rounded-xl border text-[#101828] text-sm placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-colors',
      hasError
        ? 'border-[#D92D20] bg-red-50'
        : 'border-[#E4EAF2] bg-white hover:border-[#D0D5DD]'
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-8 flex flex-col gap-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#101828] mb-1.5">
          Full Name <span className="text-[#D92D20]">*</span>
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Dr. John Smith"
          className={inputClass(!!errors.name)}
          {...register('name')}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-[#D92D20]">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#101828] mb-1.5">
          Email Address <span className="text-[#D92D20]">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="dr.smith@hospital.com"
          className={inputClass(!!errors.email)}
          {...register('email')}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#D92D20]">{errors.email.message}</p>
        )}
      </div>

      {/* Role */}
      <div>
        <label htmlFor="role" className="block text-sm font-medium text-[#101828] mb-1.5">
          I am a <span className="text-[#D92D20]">*</span>
        </label>
        <select
          id="role"
          className={cn(inputClass(!!errors.role), 'bg-white')}
          {...register('role')}
        >
          <option value="doctor">Doctor / Healthcare Professional</option>
          <option value="hospital">Hospital / Healthcare Organization</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[#101828] mb-1.5">
          Subject <span className="text-[#D92D20]">*</span>
        </label>
        <input
          id="subject"
          type="text"
          placeholder="How can we help you?"
          className={inputClass(!!errors.subject)}
          {...register('subject')}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-[#D92D20]">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#101828] mb-1.5">
          Message <span className="text-[#D92D20]">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us more about your inquiry..."
          className={inputClass(!!errors.message)}
          {...register('message')}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#D92D20]">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>

      <p className="text-xs text-[#98A2B3] text-center">
        We respect your privacy. Your information is used only to respond to your inquiry.
      </p>
    </form>
  );
}
