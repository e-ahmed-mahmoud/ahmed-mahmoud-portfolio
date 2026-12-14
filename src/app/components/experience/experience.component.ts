import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="experience" class="py-24">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollReveal class="mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400"
            >WORK HISTORY</span
          >
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">My Experience</h2>
        </div>

        <div class="relative border-l-2 border-indigo-500/30 pl-7 space-y-8">
          @for (job of experience; track job.role + job.company; let i = $index) {
            <div appScrollReveal [revealDelay]="i * 90" class="relative glass-card rounded-2xl p-6">
              <!-- Glowing Timeline Node -->
              <span
                class="absolute -left-[37px] top-7 w-4 h-4 rounded-full bg-gradient-to-r from-sky-400 to-violet-500 ring-4 ring-[#090A10] shadow-[0_0_16px_rgba(56,189,248,0.8)]"
              ></span>

              <div class="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div>
                  <h3 class="text-xl font-bold text-white">{{ job.role }}</h3>
                  <p class="text-sky-400 font-medium text-sm mt-0.5">
                    {{ job.company }} <span class="text-slate-500">·</span>
                    <span class="text-slate-400">{{ job.location }}</span>
                  </p>
                </div>
                <div class="flex items-center gap-2 text-xs">
                  <span
                    class="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 font-medium"
                    >{{ job.period }}</span
                  >
                  <span class="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">{{
                    job.type
                  }}</span>
                </div>
              </div>

              <ul class="space-y-2 text-sm text-slate-300 mb-5">
                @for (point of job.highlights; track point) {
                  <li class="flex gap-2.5">
                    <span class="text-sky-400 mt-0.5">▸</span>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>

              <div class="flex flex-wrap gap-2">
                @for (tag of job.tags; track tag) {
                  <span
                    class="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0D101B] text-sky-300 border border-sky-500/20"
                  >
                    {{ tag }}
                  </span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  experience = PORTFOLIO_DATA.experience;
}
