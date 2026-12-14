import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="about" class="py-24 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollReveal class="mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400">{{
            about.eyebrow
          }}</span>
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">{{ about.heading }}</h2>
        </div>

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <!-- Left Profile Architectural Card -->
          <div appScrollReveal class="lg:col-span-4 glass-card rounded-2xl p-6 space-y-5">
            <div class="flex items-center gap-4">
              <div
                class="w-14 h-14 rounded-2xl btn-gradient flex items-center justify-center text-xl font-bold text-white"
              >
                {{ profile.initials }}
              </div>
              <div>
                <h3 class="text-lg font-bold text-white">{{ profile.fullName }}</h3>
                <p class="text-xs text-slate-400">Senior Software Engineer · SRE</p>
              </div>
            </div>

            <div
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-medium"
            >
              <span>📍</span> {{ profile.location }}
            </div>

            <div class="pt-3 border-t border-slate-800 space-y-2.5 text-sm">
              <a
                [href]="'mailto:' + profile.email"
                class="flex items-center justify-between text-slate-300 hover:text-sky-400 transition"
              >
                <span>Email</span>
                <span class="truncate ml-2 font-mono text-xs">{{ profile.email }}</span>
              </a>
              <a
                [href]="profile.linkedin"
                target="_blank"
                rel="noopener"
                class="flex items-center justify-between text-slate-300 hover:text-sky-400 transition"
              >
                <span>LinkedIn</span>
                <span class="text-xs">View Profile →</span>
              </a>
              <a
                [href]="profile.github"
                target="_blank"
                rel="noopener"
                class="flex items-center justify-between text-slate-300 hover:text-sky-400 transition"
              >
                <span>GitHub</span>
                <span class="text-xs">View Repos →</span>
              </a>
            </div>
          </div>

          <!-- Right Narrative & 2x2 Highlights -->
          <div class="lg:col-span-8 space-y-6">
            <div appScrollReveal class="space-y-4 text-slate-300 leading-relaxed">
              @for (p of about.paragraphs; track p) {
                <p>{{ p }}</p>
              }
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              @for (item of about.highlights; track item.title; let i = $index) {
                <div appScrollReveal [revealDelay]="i * 80" class="glass-card rounded-2xl p-5">
                  <h4 class="text-white font-semibold text-base">{{ item.title }}</h4>
                  <p class="mt-2 text-sm text-slate-400 leading-relaxed">{{ item.description }}</p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- 4 Bottom Metric Counters -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          @for (metric of about.metrics; track metric.label; let i = $index) {
            <div
              appScrollReveal
              [revealDelay]="i * 70"
              class="glass-card rounded-2xl p-5 text-center"
            >
              <div class="text-2xl font-extrabold text-gradient">{{ metric.value }}</div>
              <div class="mt-1 text-xs font-medium text-slate-400">{{ metric.label }}</div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  profile = PORTFOLIO_DATA.profile;
  about = PORTFOLIO_DATA.about;
}
