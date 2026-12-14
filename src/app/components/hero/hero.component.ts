import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home" class="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <!-- Ambient Radial Glows -->
      <div
        class="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-sky-500/15 blur-[130px]"
      ></div>
      <div
        class="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-violet-600/15 blur-[130px]"
      ></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div class="grid lg:grid-cols-12 gap-12 items-center">
          <!-- Left Content -->
          <div class="lg:col-span-8 space-y-6">
            <!-- Status Pill -->
            <div
              class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-medium"
            >
              <span class="relative flex h-2.5 w-2.5">
                <span
                  class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                ></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              {{ profile.availability }}
            </div>

            <!-- Headline -->
            <h1
              class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
            >
              Hi, I'm <span class="text-gradient">{{ profile.fullName }}</span>
            </h1>

            <!-- Kinetic Role Typewriter -->
            <div
              class="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-200 min-h-[2.25rem]"
            >
              I'm a <span class="text-sky-400">{{ displayedRole() }}</span
              ><span class="cursor-blink text-violet-400 font-light">|</span>
            </div>

            <!-- Subheadline -->
            <p class="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {{ profile.subheadline }}
            </p>

            <!-- Action Row -->
            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                class="px-6 py-3 rounded-xl font-semibold text-white btn-gradient"
              >
                View Projects
              </a>
              <a
                href="#contact"
                class="px-6 py-3 rounded-xl font-semibold text-slate-200 border border-indigo-500/35 hover:border-sky-400 hover:bg-sky-500/10 transition"
              >
                Contact Me
              </a>
              <a
                [href]="profile.cvUrl"
                download
                class="px-5 py-3 rounded-xl font-semibold text-slate-300 bg-[#121624] border border-slate-700/70 hover:border-violet-400 hover:text-white transition"
              >
                Download CV
              </a>

              <!-- Social Icon Buttons -->
              <div class="flex items-center gap-2.5 ml-1">
                <a
                  [href]="profile.github"
                  target="_blank"
                  rel="noopener"
                  aria-label="GitHub"
                  class="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.04 11.04 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
                    />
                  </svg>
                </a>
                <a
                  [href]="profile.linkedin"
                  target="_blank"
                  rel="noopener"
                  aria-label="LinkedIn"
                  class="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9z"
                    />
                  </svg>
                </a>
                <a
                  [href]="'mailto:' + profile.email"
                  aria-label="Email"
                  class="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Right Avatar Frame -->
          <div class="lg:col-span-4 flex justify-center">
            <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <!-- Rotating Gradient Ring -->
              <div
                class="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400 via-blue-500 to-violet-600 animate-spin-slow p-[3px] shadow-[0_0_50px_rgba(56,189,248,0.28)]"
              >
                <div class="w-full h-full rounded-full bg-[#090A10]"></div>
              </div>

              <!-- Circular Portrait Container -->
              <div
                class="relative w-[92%] h-[92%] rounded-full overflow-hidden bg-[#121624] border border-indigo-500/25"
              >
                <img
                  [src]="profile.profileImage"
                  [alt]="profile.fullName"
                  class="w-full h-full object-cover object-top scale-105 transition-transform duration-500 hover:scale-110"
                />
                <!-- Subtle dark vignette at bottom to soften white background edge -->
                <div
                  class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A10]/45 via-transparent to-transparent"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4 Animated KPI Stat Badges -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          @for (kpi of kpis; track kpi.label) {
            <div class="glass-card rounded-2xl p-5 text-center sm:text-left">
              <div class="text-2xl sm:text-3xl font-extrabold text-gradient">{{ kpi.value }}</div>
              <div class="mt-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                {{ kpi.label }}
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit, OnDestroy {
  profile = PORTFOLIO_DATA.profile;
  kpis = PORTFOLIO_DATA.heroKpis;
  displayedRole = signal('');

  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timerId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.tick();
  }

  ngOnDestroy(): void {
    if (this.timerId) clearTimeout(this.timerId);
  }

  private tick(): void {
    const current = this.profile.heroRoles[this.roleIndex];
    if (!this.isDeleting) {
      this.charIndex++;
      this.displayedRole.set(current.slice(0, this.charIndex));
      if (this.charIndex === current.length) {
        this.isDeleting = true;
        this.timerId = setTimeout(() => this.tick(), 1800);
        return;
      }
    } else {
      this.charIndex--;
      this.displayedRole.set(current.slice(0, this.charIndex));
      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.profile.heroRoles.length;
      }
    }
    this.timerId = setTimeout(() => this.tick(), this.isDeleting ? 45 : 75);
  }
}
