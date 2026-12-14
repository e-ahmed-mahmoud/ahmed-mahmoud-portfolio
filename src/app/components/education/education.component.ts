import { Component, computed, signal } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

export interface LinkedInCertificationItem {
  title: string;
  issuer: string;
  issuerBadge: string;
  issuedDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <section id="education" class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <!-- Part 1: Education & Research -->
        <div>
          <div appScrollReveal class="mb-10">
            <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400">
              ACADEMIC BACKGROUND
            </span>
            <h2 class="mt-2 text-3xl sm:text-4xl font-bold text-white">Education & Research</h2>
          </div>

          <div class="grid lg:grid-cols-12 gap-6">
            <!-- Degree & Graduation Project -->
            <div
              appScrollReveal
              class="lg:col-span-7 glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div class="flex items-start gap-4">
                  <div
                    class="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-sky-400 font-extrabold text-sm shrink-0"
                  >
                    MU
                  </div>
                  <div class="flex-1">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <h3 class="text-lg font-bold text-white">{{ edu.degree }}</h3>
                      <span class="text-xs font-semibold text-sky-400">{{ edu.period }}</span>
                    </div>
                    <p class="text-sm text-slate-400 mt-0.5">
                      {{ edu.institution }} · <span class="text-slate-300">{{ edu.grade }}</span>
                    </p>
                  </div>
                </div>

                <div class="mt-5 p-4 rounded-xl bg-[#0D101B] border border-indigo-500/20">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-slate-200">
                      Graduation Project: {{ edu.graduationProject.title }}
                    </span>
                    <span
                      class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold"
                    >
                      {{ edu.graduationProject.grade }}
                    </span>
                  </div>
                  <div class="flex flex-wrap gap-1.5 mt-3">
                    @for (tech of edu.graduationProject.stack; track tech) {
                      <span
                        class="px-2.5 py-0.5 rounded-md text-[11px] bg-slate-800/90 text-slate-300 border border-slate-700/60"
                      >
                        {{ tech }}
                      </span>
                    }
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column: IEEE Publication & FWD Scholarship -->
            <div class="lg:col-span-5 space-y-5">
              <div appScrollReveal [revealDelay]="80" class="glass-card rounded-2xl p-6">
                <div class="flex items-start justify-between gap-3">
                  <span
                    class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-400/30"
                  >
                    IEEE Published Paper
                  </span>
                  <a
                    [href]="edu.publication.url"
                    target="_blank"
                    rel="noopener"
                    class="text-xs font-semibold text-sky-400 hover:underline shrink-0"
                  >
                    IEEE.org ↗
                  </a>
                </div>
                <h4 class="text-base font-bold text-white mt-3 leading-snug">
                  "{{ edu.publication.title }}"
                </h4>
                <p class="text-xs text-slate-400 mt-1.5">
                  Published on {{ edu.publication.publisher }}
                </p>
              </div>

              <div
                appScrollReveal
                [revealDelay]="140"
                class="glass-card rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div class="flex items-center gap-3.5">
                  <div
                    class="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 font-bold text-xs shrink-0"
                  >
                    FWD
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-white">{{ edu.scholarship.title }}</h4>
                    <p class="text-xs text-slate-400 mt-0.5">{{ edu.scholarship.institution }}</p>
                  </div>
                </div>
                <span class="text-xs font-semibold text-indigo-300 shrink-0">{{
                  edu.scholarship.year
                }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Part 2: LinkedIn-Style Licenses & Certifications -->
        <div id="certifications">
          <div
            appScrollReveal
            class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div>
              <span class="text-xs font-bold tracking-[0.2em] uppercase text-sky-400">
                VERIFIED CREDENTIALS
              </span>
              <h2 class="mt-2 text-2xl sm:text-3xl font-bold text-white">
                Licenses & certifications
                <span class="ml-2 text-sm font-semibold text-slate-400">
                  ({{ filteredCerts().length }})
                </span>
              </h2>
            </div>

            <button
              type="button"
              (click)="showAll.set(!showAll())"
              class="self-start md:self-auto px-4 py-2 rounded-xl text-xs font-semibold text-sky-300 bg-[#121624] border border-indigo-500/25 hover:border-sky-400 transition cursor-pointer"
            >
              {{ showAll() ? 'Show Top 6' : 'Show All (' + filteredCerts().length + ')' }}
            </button>
          </div>

          <!-- Issuer Filter Pills -->
          <div class="flex flex-wrap gap-2 mb-6">
            @for (filter of issuerFilters; track filter) {
              <button
                type="button"
                (click)="selectedIssuer.set(filter)"
                class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer"
                [class]="
                  selectedIssuer() === filter
                    ? 'btn-gradient text-white'
                    : 'bg-[#121624] text-slate-400 border border-indigo-500/20 hover:text-white hover:border-sky-400/50'
                "
              >
                {{ filter }}
              </button>
            }
          </div>

          <!-- LinkedIn-Style Credential List -->
          <div class="glass-card rounded-2xl divide-y divide-indigo-500/15 overflow-hidden">
            @for (cert of visibleCerts(); track cert.credentialId ?? cert.title) {
              <div
                class="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-indigo-500/[0.04] transition"
              >
                <div class="flex items-start gap-4">
                  <!-- Issuer Square Badge -->
                  <div
                    class="w-12 h-12 rounded-xl bg-[#0D101B] border border-indigo-500/25 flex items-center justify-center text-xs font-extrabold text-sky-300 shrink-0 mt-0.5"
                  >
                    {{ cert.issuerBadge }}
                  </div>

                  <!-- Credential Details -->
                  <div class="space-y-1">
                    <h3 class="text-base font-bold text-white leading-snug">
                      {{ cert.title }}
                    </h3>
                    <p class="text-sm text-slate-300 font-medium">
                      {{ cert.issuer }}
                    </p>

                    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      @if (cert.issuedDate) {
                        <span>{{ cert.issuedDate }}</span>
                      }
                      @if (cert.issuedDate && cert.credentialId) {
                        <span class="text-slate-600">•</span>
                      }
                      @if (cert.credentialId) {
                        <span class="font-mono text-[11px] text-slate-400">
                          Credential ID {{ cert.credentialId }}
                        </span>
                      }
                    </div>

                    @if (cert.skills?.length) {
                      <div class="flex flex-wrap items-center gap-1.5 pt-2">
                        <span class="text-[11px] font-semibold text-slate-400 mr-1">Skills:</span>
                        @for (skill of cert.skills; track skill) {
                          <span
                            class="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#0D101B] text-indigo-200 border border-indigo-500/20"
                          >
                            {{ skill }}
                          </span>
                        }
                      </div>
                    }
                  </div>
                </div>

                <!-- Show Credential Action -->
                @if (cert.credentialUrl) {
                  <a
                    [href]="cert.credentialUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-[#0D101B] border border-indigo-500/30 hover:border-sky-400 hover:text-sky-300 transition shrink-0"
                  >
                    <span>Show credential</span>
                    <span>↗</span>
                  </a>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  edu = PORTFOLIO_DATA.education;

  private allCerts: LinkedInCertificationItem[] = [
    {
      title: 'AI Foundations: How Artificial Intelligence Works',
      issuer: 'IBM',
      issuerBadge: 'IBM',
      issuedDate: 'Issued Dec 2026',
      credentialId: 'RFFW2O3ZO6T8',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/records/RFFW2O3ZO6T8',
      skills: ['Artificial Intelligence (AI)', 'AI Prompting', '+1 skill'],
    },
    {
      title: 'Google AI Professional Certificate',
      issuer: 'Google',
      issuerBadge: 'G',
      issuedDate: 'Issued Oct 2026',
      credentialId: 'I6APRV1HMAND',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/I6APRV1HMAND',
      skills: ['Artificial Intelligence (AI)', 'AI Prompting'],
    },
    {
      title: 'Microsoft Full-Stack Developer',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      credentialId: '86RLO4VX4SPA',
      credentialUrl:
        'https://www.coursera.org/account/accomplishments/professional-cert/certificate/86RLO4VX4SPA',
      skills: ['Blazor', 'Full-Stack Development', '+1 skill'],
    },
    {
      title: 'Deployment and DevOps',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      issuedDate: 'Issued Oct 2026',
      credentialId: 'R2O58SZKQRI9',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/records/R2O58SZKQRI9',
      skills: ['DevOps', 'Azure DevOps Server'],
    },
    {
      title: 'Data Structures and Algorithms',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      issuedDate: 'Issued Oct 2026',
      credentialId: '5JTM7XNFZKXJ',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/records/5JTM7XNFZKXJ',
      skills: ['Algorithms', 'Data Structures'],
    },
    {
      title: 'Back-End Development with .NET',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      issuedDate: 'Issued Sep 2026',
      credentialId: 'URZDTP9N2ZEM',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/records/URZDTP9N2ZEM',
    },
    {
      title: 'Blazor for Front-End Development',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      issuedDate: 'Issued Sep 2026',
      credentialId: 'E7SZLMW8Q112',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/E7SZLMW8Q112',
      skills: ['Blazor'],
    },
    {
      title: 'Foundations of Coding Full-Stack',
      issuer: 'Microsoft',
      issuerBadge: 'MS',
      issuedDate: 'Issued Jul 2026',
      credentialId: 'ZD0OKSFXR8AX',
      credentialUrl: 'https://coursera.org/verify/ZD0OKSFXR8AX',
      skills: ['Full-Stack Development'],
    },
    {
      title: 'Foundational C# with Microsoft',
      issuer: 'freeCodeCamp',
      issuerBadge: 'fCC',
      issuedDate: 'Issued Nov 2024',
      credentialId: 'ahmedmahmoud6618-fcswm',
      credentialUrl:
        'https://freecodecamp.org/certification/AhmedMahmoud6618/foundational-c-sharp-with-microsoft',
      skills: ['C#'],
    },
    {
      title: 'TypeScript Fundamentals',
      issuer: 'Information Technology Institute (ITI)',
      issuerBadge: 'ITI',
      issuedDate: 'Issued Sep 2021',
      credentialId: 'hwans4mykI',
      credentialUrl:
        'https://drive.google.com/file/d/1EJZP0aXV7A_kt3ZC1JNuJmb9Wr6VU73m/view?usp=sharing',
    },
    {
      title: 'React JS',
      issuer: 'Information Technology Institute (ITI)',
      issuerBadge: 'ITI',
      issuedDate: 'Issued Mar 2021',
      credentialId: 'iVtjcS4fOR',
      credentialUrl:
        'https://drive.google.com/file/d/1agq3dqw12kWCyakoAqCIlKrhylQ79oa1/view?usp=sharing',
    },
    {
      title: 'Modern JavaScript: ES6 and beyond',
      issuer: 'Information Technology Institute (ITI)',
      issuerBadge: 'ITI',
      issuedDate: 'Issued Feb 2021',
      credentialId: 'FdtBjEDHwf',
      credentialUrl:
        'https://drive.google.com/file/d/1fiP5fitwX6dwGvyqjE0bJDRV4Z7lv3gv/view?usp=sharing',
    },
    {
      title: 'Database Fundamentals',
      issuer: 'Information Technology Institute (ITI)',
      issuerBadge: 'ITI',
      issuedDate: 'Issued Feb 2021',
      credentialId: 'FManciRV3P',
      credentialUrl:
        'https://drive.google.com/file/d/1TGz6JAABlCgjlwUK6H83GDFYHsy9kz58/view?usp=sharing',
    },
    {
      title: 'Learn HTML & CSS',
      issuer: 'Information Technology Institute (ITI)',
      issuerBadge: 'ITI',
      issuedDate: 'Issued Dec 2020',
      credentialId: 'wnvENhXCFB',
      credentialUrl:
        'https://drive.google.com/file/d/1MIfUrMsZjxi3zChUZ9cwyQwyifZftJ4k/view?usp=sharing',
    },
    {
      title: 'Python and PyQt5',
      issuer: 'Udemy',
      issuerBadge: 'U',
      issuedDate: 'Issued Apr 2019',
      credentialId: 'UC-1ZW75LKT',
      credentialUrl: 'http://ude.my/UC-1ZW75LKT',
    },
  ];

  issuerFilters = ['All', 'Microsoft', 'Google', 'IBM', 'ITI', 'freeCodeCamp', 'Udemy'];
  selectedIssuer = signal<string>('All');
  showAll = signal<boolean>(false);

  filteredCerts = computed(() => {
    const active = this.selectedIssuer();
    if (active === 'All') return this.allCerts;
    if (active === 'ITI') {
      return this.allCerts.filter((c) => c.issuer.toLowerCase().includes('iti'));
    }
    return this.allCerts.filter((c) => c.issuer.toLowerCase() === active.toLowerCase());
  });

  visibleCerts = computed(() => {
    const list = this.filteredCerts();
    return this.showAll() ? list : list.slice(0, 6);
  });
}
