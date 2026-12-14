import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollRevealDirective],
  template: `
    <section id="contact" class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollReveal class="mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400"
            >GET IN TOUCH</span
          >
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">Let's Connect</h2>
        </div>

        <div class="grid lg:grid-cols-12 gap-8">
          <!-- Left: Professional Contact Channels Only -->
          <div appScrollReveal class="lg:col-span-5 space-y-4">
            <a
              [href]="'mailto:' + profile.email"
              class="glass-card rounded-2xl p-5 flex items-center justify-between block"
            >
              <div>
                <p class="text-xs uppercase tracking-wider text-slate-400">Email</p>
                <p class="text-sm font-semibold text-white mt-1">{{ profile.email }}</p>
              </div>
              <span class="text-sky-400">→</span>
            </a>

            <a
              [href]="profile.linkedin"
              target="_blank"
              rel="noopener"
              class="glass-card rounded-2xl p-5 flex items-center justify-between block"
            >
              <div>
                <p class="text-xs uppercase tracking-wider text-slate-400">LinkedIn</p>
                <p class="text-sm font-semibold text-white mt-1">Connect Professionally</p>
              </div>
              <span class="text-sky-400">→</span>
            </a>

            <a
              [href]="profile.github"
              target="_blank"
              rel="noopener"
              class="glass-card rounded-2xl p-5 flex items-center justify-between block"
            >
              <div>
                <p class="text-xs uppercase tracking-wider text-slate-400">GitHub</p>
                <p class="text-sm font-semibold text-white mt-1">Explore Architecture & Code</p>
              </div>
              <span class="text-sky-400">→</span>
            </a>

            <div class="glass-card rounded-2xl p-5">
              <p class="text-xs uppercase tracking-wider text-slate-400">Location</p>
              <p class="text-sm font-semibold text-white mt-1">{{ profile.location }}</p>
            </div>
          </div>

          <!-- Right: Netlify-Ready Contact Form -->
          <div appScrollReveal class="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              (ngSubmit)="onSubmit()"
              #contactForm="ngForm"
              class="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p class="hidden">
                <label>Don't fill this out: <input name="bot-field" /></label>
              </p>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                    >Your Name</label
                  >
                  <input
                    type="text"
                    name="name"
                    required
                    [(ngModel)]="form.name"
                    placeholder="John Doe"
                    class="w-full px-4 py-3 rounded-xl bg-[#0D101B] border border-indigo-500/25 text-white text-sm focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label
                    class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                    >Email Address</label
                  >
                  <input
                    type="email"
                    name="email"
                    required
                    email
                    [(ngModel)]="form.email"
                    placeholder="john@company.com"
                    class="w-full px-4 py-3 rounded-xl bg-[#0D101B] border border-indigo-500/25 text-white text-sm focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label
                  class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                  >Subject</label
                >
                <input
                  type="text"
                  name="subject"
                  required
                  [(ngModel)]="form.subject"
                  placeholder="Senior Role / Architecture Inquiry"
                  class="w-full px-4 py-3 rounded-xl bg-[#0D101B] border border-indigo-500/25 text-white text-sm focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label
                  class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                  >Message</label
                >
                <textarea
                  name="message"
                  rows="4"
                  required
                  [(ngModel)]="form.message"
                  placeholder="Tell me about your team or project..."
                  class="w-full px-4 py-3 rounded-xl bg-[#0D101B] border border-indigo-500/25 text-white text-sm focus:outline-none focus:border-sky-400"
                ></textarea>
              </div>

              <button
                type="submit"
                [disabled]="contactForm.invalid || status() === 'submitting'"
                class="w-full sm:w-auto px-7 py-3 rounded-xl font-semibold text-white btn-gradient disabled:opacity-50 cursor-pointer"
              >
                {{ status() === 'submitting' ? 'Sending...' : 'Send Message' }}
              </button>

              @if (status() === 'success') {
                <div
                  class="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm"
                >
                  Message sent successfully! I'll get back to you shortly.
                </div>
              }
              @if (status() === 'error') {
                <div
                  class="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-sm"
                >
                  Something went wrong. Please email me directly at {{ profile.email }}.
                </div>
              }
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  profile = PORTFOLIO_DATA.profile;
  status = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  form = { name: '', email: '', subject: '', message: '' };

  async onSubmit(): Promise<void> {
    this.status.set('submitting');
    const body = new URLSearchParams({
      'form-name': 'contact',
      ...this.form,
    }).toString();

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error('Network error');
      this.status.set('success');
      this.form = { name: '', email: '', subject: '', message: '' };
    } catch {
      this.status.set('error');
    }
  }
}
