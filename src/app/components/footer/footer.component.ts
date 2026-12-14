import { Component, HostListener, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="border-t border-indigo-500/15 bg-[#090A10]/90 py-10">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div class="flex items-center gap-3">
          <span
            class="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center font-bold text-white text-sm"
          >
            {{ profile.initials }}
          </span>
          <div>
            <p class="font-bold text-white text-sm">{{ profile.fullName }}</p>
            <p class="text-xs text-slate-400">
              Senior Software Engineer · SRE & Full-Stack · {{ profile.location }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap justify-center gap-5 text-xs text-slate-400">
          <a href="#home" class="hover:text-white transition">Home</a>
          <a href="#about" class="hover:text-white transition">About</a>
          <a href="#skills" class="hover:text-white transition">Skills</a>
          <a href="#experience" class="hover:text-white transition">Experience</a>
          <a href="#projects" class="hover:text-white transition">Projects</a>
          <a href="#contact" class="hover:text-white transition">Contact</a>
        </div>

        <p class="text-xs text-slate-500">
          © {{ year }} {{ profile.fullName }}. Built with Angular & Signals.
        </p>
      </div>
    </footer>

    @if (showTop()) {
      <button
        type="button"
        (click)="scrollToTop()"
        aria-label="Scroll to top"
        class="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl btn-gradient text-white flex items-center justify-center shadow-lg cursor-pointer"
      >
        ↑
      </button>
    }
  `,
})
export class FooterComponent {
  profile = PORTFOLIO_DATA.profile;
  year = new Date().getFullYear();
  showTop = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 400);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
