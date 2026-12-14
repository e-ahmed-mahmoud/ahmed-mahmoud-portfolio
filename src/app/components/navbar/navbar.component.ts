import { Component, HostListener, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <header
      class="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      [class]="
        isScrolled()
          ? 'bg-[#090A10]/85 backdrop-blur-xl border-b border-indigo-500/20 py-3'
          : 'bg-transparent py-5'
      "
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <!-- Brand Monogram -->
        <a href="#home" class="flex items-center gap-2.5 group">
          <span
            class="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center font-bold text-white text-sm tracking-tight shadow-lg shadow-blue-500/25"
          >
            {{ profile.initials }}
          </span>
          <span class="text-lg font-bold tracking-tight text-white">
            {{ profile.firstName }}<span class="text-gradient">.</span>
          </span>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-7">
          @for (link of navLinks; track link.id) {
            <a
              [href]="'#' + link.id"
              (click)="activeSection.set(link.id)"
              class="relative text-sm font-medium transition-colors duration-200 py-1"
              [class]="
                activeSection() === link.id ? 'text-white' : 'text-slate-400 hover:text-white'
              "
            >
              {{ link.label }}
              @if (activeSection() === link.id) {
                <span
                  class="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-violet-500"
                ></span>
              }
            </a>
          }
        </nav>

        <!-- Right CTA & Mobile Toggle -->
        <div class="flex items-center gap-3">
          <a
            href="#contact"
            class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-gradient"
          >
            Hire Me
          </a>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            aria-label="Toggle Menu"
            class="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              @if (!mobileOpen()) {
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              } @else {
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              }
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <div
          class="lg:hidden bg-[#0D101B]/95 backdrop-blur-xl border-b border-indigo-500/20 px-4 pt-3 pb-5 space-y-2"
        >
          @for (link of navLinks; track link.id) {
            <a
              [href]="'#' + link.id"
              (click)="activeSection.set(link.id); mobileOpen.set(false)"
              class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-indigo-500/10"
            >
              {{ link.label }}
            </a>
          }
          <a
            href="#contact"
            (click)="mobileOpen.set(false)"
            class="block text-center mt-3 px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-gradient"
          >
            Hire Me
          </a>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  profile = PORTFOLIO_DATA.profile;
  isScrolled = signal(false);
  mobileOpen = signal(false);
  activeSection = signal('home');

  navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 24);

    for (const link of [...this.navLinks].reverse()) {
      const el = document.getElementById(link.id);
      if (el && el.getBoundingClientRect().top <= 140) {
        this.activeSection.set(link.id);
        break;
      }
    }
  }
}
