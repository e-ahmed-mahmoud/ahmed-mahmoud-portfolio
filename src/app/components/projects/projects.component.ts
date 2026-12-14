import { Component, computed, signal } from '@angular/core';
import { PORTFOLIO_DATA, ProjectCategory } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="projects" class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          appScrollReveal
          class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400"
              >PORTFOLIO & CASE STUDIES</span
            >
            <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">Featured Work</h2>
          </div>

          <!-- Category Filter Tabs -->
          <div class="flex flex-wrap gap-2">
            @for (tab of categories; track tab) {
              <button
                type="button"
                (click)="selectedCategory.set(tab)"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer"
                [class]="
                  selectedCategory() === tab
                    ? 'btn-gradient text-white'
                    : 'bg-[#121624] text-slate-400 border border-indigo-500/20 hover:text-white hover:border-sky-400/50'
                "
              >
                {{ tab }}
              </button>
            }
          </div>
        </div>

        <!-- 3-Column Card Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (project of filteredProjects(); track project.title) {
            <article class="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <span
                    class="px-3 py-1 rounded-full text-[11px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-400/30"
                  >
                    {{ project.badge }}
                  </span>
                  <div class="flex items-center gap-2">
                    @if (project.githubUrl) {
                      <a
                        [href]="project.githubUrl"
                        target="_blank"
                        rel="noopener"
                        class="text-xs text-slate-400 hover:text-sky-400 transition"
                        >GitHub ↗</a
                      >
                    }
                    @if (project.liveUrl) {
                      <a
                        [href]="project.liveUrl"
                        target="_blank"
                        rel="noopener"
                        class="text-xs text-sky-400 hover:text-sky-300 transition"
                        >Live ↗</a
                      >
                    }
                  </div>
                </div>

                <h3 class="text-lg font-bold text-white leading-snug">{{ project.title }}</h3>
                <p class="mt-3 text-sm text-slate-400 leading-relaxed">{{ project.description }}</p>
              </div>

              <div class="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                @for (tech of project.stack; track tech) {
                  <span
                    class="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#0D101B] text-slate-300 border border-indigo-500/20"
                  >
                    {{ tech }}
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  categories: ProjectCategory[] = [
    'All',
    'Gov & Enterprise',
    'Full-Stack (.NET + Angular/React)',
    'Microservices & SRE',
  ];

  selectedCategory = signal<ProjectCategory>('All');

  filteredProjects = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === active);
  });
}
