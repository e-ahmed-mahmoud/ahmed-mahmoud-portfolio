import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="education" class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollReveal class="mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400">CREDENTIALS</span>
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">
            Education, Publication & Certifications
          </h2>
        </div>

        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Left: Education & IEEE Publication -->
          <div class="space-y-5">
            <div appScrollReveal class="glass-card rounded-2xl p-6">
              <div
                class="flex items-center justify-between text-xs text-sky-400 font-semibold mb-2"
              >
                <span>BACHELOR'S DEGREE</span>
                <span>{{ edu.period }}</span>
              </div>
              <h3 class="text-xl font-bold text-white">{{ edu.degree }}</h3>
              <p class="text-sm text-slate-400 mt-1">{{ edu.institution }} · {{ edu.grade }}</p>

              <div class="mt-4 p-4 rounded-xl bg-[#0D101B] border border-indigo-500/20">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-slate-300"
                    >Graduation Project: {{ edu.graduationProject.title }}</span
                  >
                  <span
                    class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[11px] font-bold"
                    >{{ edu.graduationProject.grade }}</span
                  >
                </div>
                <div class="flex flex-wrap gap-1.5 mt-3">
                  @for (tech of edu.graduationProject.stack; track tech) {
                    <span class="px-2 py-0.5 rounded text-[11px] bg-slate-800/80 text-slate-300">{{
                      tech
                    }}</span>
                  }
                </div>
              </div>
            </div>

            <!-- IEEE Publication -->
            <div
              appScrollReveal
              [revealDelay]="80"
              class="glass-card rounded-2xl p-6 flex items-start justify-between gap-4"
            >
              <div>
                <span
                  class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-400/30 mb-2"
                >
                  IEEE Published Research Paper
                </span>
                <h4 class="text-base font-bold text-white">"{{ edu.publication.title }}"</h4>
                <p class="text-xs text-slate-400 mt-1">
                  Published on {{ edu.publication.publisher }}
                </p>
              </div>
              <a
                [href]="edu.publication.url"
                target="_blank"
                rel="noopener"
                class="text-xs font-semibold text-sky-400 hover:underline shrink-0"
              >
                IEEE.org ↗
              </a>
            </div>

            <!-- FWD Scholarship -->
            <div
              appScrollReveal
              [revealDelay]="140"
              class="glass-card rounded-2xl p-5 flex items-center justify-between"
            >
              <div>
                <h4 class="text-base font-bold text-white">{{ edu.scholarship.title }}</h4>
                <p class="text-xs text-slate-400 mt-0.5">{{ edu.scholarship.institution }}</p>
              </div>
              <span class="text-xs font-semibold text-indigo-300">{{ edu.scholarship.year }}</span>
            </div>
          </div>

          <!-- Right: Verified Certifications Grid -->
          <div id="certifications" class="space-y-4">
            <h3 class="text-lg font-bold text-white mb-4">Verified Certifications</h3>
            <div class="grid sm:grid-cols-2 gap-4">
              @for (cert of certifications; track cert.title; let i = $index) {
                <div
                  appScrollReveal
                  [revealDelay]="i * 70"
                  class="glass-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <span
                    class="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-sky-400 text-sm font-bold mb-3"
                  >
                    ✓
                  </span>
                  <div>
                    <h4 class="text-sm font-bold text-white leading-snug">{{ cert.title }}</h4>
                    <p class="text-xs text-slate-400 mt-1">{{ cert.issuer }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  edu = PORTFOLIO_DATA.education;
  certifications = PORTFOLIO_DATA.certifications;
}
