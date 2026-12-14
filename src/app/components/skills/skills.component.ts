import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="skills" class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div appScrollReveal class="mb-12">
          <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400"
            >TECHNICAL SKILLS</span
          >
          <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">My Expertise</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          @for (cat of categories; track cat.title; let i = $index) {
            <div appScrollReveal [revealDelay]="i * 90" class="glass-card rounded-2xl p-6">
              <div class="flex items-center gap-3 mb-5">
                <div
                  class="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 font-bold"
                >
                  @switch (cat.icon) {
                    @case ('backend') {
                      <span>BE</span>
                    }
                    @case ('frontend') {
                      <span>UI</span>
                    }
                    @case ('cloud') {
                      <span>SRE</span>
                    }
                    @case ('workflow') {
                      <span>BPM</span>
                    }
                  }
                </div>
                <h3 class="text-lg font-bold text-white">{{ cat.title }}</h3>
              </div>

              <div class="flex flex-wrap gap-2">
                @for (skill of cat.skills; track skill) {
                  <span
                    class="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0D101B] text-slate-200 border border-indigo-500/20 hover:border-sky-400/60 hover:text-sky-300 transition"
                  >
                    {{ skill }}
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
export class SkillsComponent {
  categories = PORTFOLIO_DATA.skillCategories;
}
