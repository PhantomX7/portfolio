<script lang="ts">
  import { portfolioData } from './data';
  import { onMount, tick } from 'svelte';

  const d = portfolioData;
  const [first, ...rest] = d.name.split(' ');

  let isMobileMenuOpen = $state(false);
  let isScrolled = $state(false);
  let activeFilter = $state('All');

  let filteredProjects = $derived(
    activeFilter === 'All' 
      ? d.projects 
      : d.projects.filter(p => p.category === activeFilter)
  );

  let formStatus = $state('idle'); // idle, sending, sent

  const categories = ['All', ...new Set(d.projects.map(p => p.category))];

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 50;
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  });

  // Action for scroll reveal animation
  function reveal(node: HTMLElement) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          const fill = entry.target.querySelector('.skill-fill') as HTMLElement;
          const target = entry.target as HTMLElement;
          if (fill && target.dataset.level) {
             fill.style.width = target.dataset.level + '%';
          }
        }
      });
    }, { threshold: 0.15 });

    observer.observe(node);

    return {
      destroy() {
        observer.disconnect();
      }
    };
  }

  function getSkillIcon(name: string) {
    if (name.includes('Backend')) return 'fas fa-server';
    if (name.includes('PHP')) return 'fab fa-php';
    if (name.includes('Database')) return 'fas fa-database';
    if (name.includes('Architecture')) return 'fas fa-network-wired';
    if (name.includes('Test')) return 'fas fa-vial';
    if (name.includes('Frontend')) return 'fab fa-react';
    return 'fas fa-code';
  }

  function handleFormSubmit(e: Event) {
    e.preventDefault();
    formStatus = 'sent';
    setTimeout(() => {
      formStatus = 'idle';
      (e.target as HTMLFormElement).reset();
    }, 2500);
  }
</script>

<svelte:head>
  <title>{d.name} — Portfolio</title>
</svelte:head>

<!-- ===== BACKGROUND EFFECTS ===== -->
<div class="fixed inset-0 z-0 pointer-events-none" style="background-image: radial-gradient(circle at 1px 1px, rgba(108, 99, 255, 0.06) 1px, transparent 0); background-size: 40px 40px;"></div>
<div class="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-accent-purple/20 blur-[120px] pointer-events-none z-0 animate-float"></div>
<div class="fixed bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-accent-pink/20 blur-[120px] pointer-events-none z-0 animate-float-delayed"></div>
<div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accent-teal/10 blur-[120px] pointer-events-none z-0 animate-float-slow"></div>

<!-- ===== NAVBAR ===== -->
<nav class="fixed top-0 inset-x-0 z-50 px-6 py-4 transition-all duration-300 {isScrolled ? 'bg-dark-900/85 backdrop-blur-xl border-b border-dark-400' : ''}">
    <div class="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" class="text-xl font-extrabold gradient-text tracking-tight">
            &lt;{d.initials}/&gt;
        </a>
        <ul class="hidden md:flex items-center gap-8 list-none">
            {#each d.navLinks as l}
                <li>
                    <a href={l.href} class="relative text-sm font-medium text-gray-400 hover:text-white transition-colors
                               after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0
                               after:bg-linear-to-r after:from-accent-purple after:to-accent-pink
                               after:transition-all after:duration-300 hover:after:w-full">
                        {l.label}
                    </a>
                </li>
            {/each}
        </ul>
        <button onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)} class="md:hidden text-gray-200 text-xl bg-transparent border-none cursor-pointer">
            <i class="fas fa-bars"></i>
        </button>
    </div>
    <!-- Mobile Menu -->
    {#if isMobileMenuOpen}
        <ul class="flex flex-col gap-4 mt-4 px-2 pb-4 md:hidden list-none">
            {#each d.navLinks as l}
                <li>
                    <a href={l.href} onclick={() => isMobileMenuOpen = false} class="block text-gray-300 hover:text-white transition-colors">
                        {l.label}
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</nav>

<!-- ===== HERO ===== -->
<section id="home" class="relative z-10 min-h-screen flex items-center pt-20 px-6">
    <div class="max-w-6xl mx-auto w-full">
        <div class="grid md:grid-cols-2 gap-12 items-center">
            <!-- Text -->
            <div class="text-center md:text-left order-2 md:order-1">
                <div class="flex items-center gap-2 justify-center md:justify-start mb-4">
                    <span class="w-8 h-0.5 bg-accent-teal"></span>
                    <span class="font-mono text-sm text-accent-teal">{d.greeting}</span>
                </div>
                <h1 class="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-4">
                    {first}<br/><span class="gradient-text">{rest.join(" ")}</span>
                </h1>
                <p class="text-lg text-gray-400 mb-2">{d.title}</p>
                <p class="text-gray-500 max-w-lg mx-auto md:mx-0 mb-8">{d.description}</p>
                <div class="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                    <a href="#contact" class="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-white
                               bg-linear-to-r from-accent-purple to-accent-pink shadow-lg shadow-accent-purple/30
                               hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-purple/40 transition-all duration-300">
                        <i class="fas fa-paper-plane"></i> Get in Touch
                    </a>
                    <a href={d.resumeLink} class="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-gray-200
                               border border-dark-400 hover:border-accent-purple hover:bg-accent-purple/10
                               hover:-translate-y-0.5 transition-all duration-300">
                        <i class="fas fa-download"></i> Resume
                    </a>
                </div>
                <div class="flex gap-3 justify-center md:justify-start">
                    {#each d.socials as s}
                        <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                           class="w-11 h-11 flex items-center justify-center rounded-xl border border-dark-400 text-gray-400
                                  hover:text-accent-purple hover:border-accent-purple hover:bg-accent-purple/10
                                  hover:-translate-y-1 transition-all duration-300">
                            <i class={s.icon}></i>
                        </a>
                    {/each}
                </div>
            </div>

            <!-- Image -->
            <div class="flex justify-center items-center order-1 md:order-2">
                <div class="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    <div class="absolute -inset-3 rounded-full border-2 border-dashed border-dark-400 animate-spin-slow">
                        <span class="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent-purple rounded-full"></span>
                    </div>
                    {#if d.avatarUrl}
                        <img src={d.avatarUrl} alt={d.name} class="w-full h-full rounded-full object-cover border-[3px] border-dark-400 relative z-10" />
                    {:else}
                        <div class="w-full h-full rounded-full bg-gradient-to-br from-accent-purple to-accent-pink
                                    flex items-center justify-center text-6xl md:text-7xl font-black text-white relative z-10 border-[3px] border-dark-400">
                            {d.initials}
                        </div>
                    {/if}
                    <div class="absolute bottom-6 right-0 z-20 flex items-center gap-2 px-4 py-2
                                bg-dark-600/90 backdrop-blur-md border border-dark-400 rounded-full">
                        <span class="w-2 h-2 bg-accent-teal rounded-full animate-pulse-glow"></span>
                        <span class="text-xs font-medium text-accent-teal">{d.status}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ===== STATS ===== -->
<section class="relative z-10 px-6 py-4">
    <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {#each d.stats as s}
                <div use:reveal class="card-base card-hover p-6 text-center group reveal relative overflow-hidden">
                    <div class="absolute top-0 inset-x-0 h-[3px] bg-linear-to-r from-accent-purple to-accent-pink
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div class="text-3xl md:text-4xl font-extrabold gradient-text">{s.number}</div>
                    <div class="text-sm text-gray-400 mt-1">{s.label}</div>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- ===== ABOUT ===== -->
<section id="about" class="relative z-10 px-6 py-24">
    <div class="max-w-6xl mx-auto">
        <span class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-purple uppercase tracking-[2px] mb-3">
            <i class="fas fa-user text-[10px]"></i> About Me
        </span>
        <h2 use:reveal class="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 reveal">
            Get to know me
        </h2>
        <p use:reveal class="text-gray-400 text-lg max-w-xl mb-12 reveal">
            A little background about who I am and what drives me.
        </p>
        <div class="grid lg:grid-cols-2 gap-12">
            <!-- Left: Bio -->
            <div use:reveal class="reveal">
                {#each d.about.paragraphs as p}
                    <p class="text-gray-400 mb-5 leading-relaxed">{p}</p>
                {/each}
                <div class="grid grid-cols-2 gap-4 mt-6">
                    {#each d.about.info as i}
                        <div>
                            <span class="block text-[11px] uppercase tracking-widest text-muted font-semibold">{i.label}</span>
                            <span class="font-semibold text-gray-100">{i.value}</span>
                        </div>
                    {/each}
                </div>
            </div>
            <!-- Right: Tech Stack -->
            <div use:reveal class="reveal">
                <h3 class="text-xl font-bold mb-5">🛠 Tech Stack</h3>
                {#each d.about.techStack as cat}
                    <div class="mb-5">
                        <div class="text-[11px] uppercase tracking-[2px] text-muted font-semibold mb-2">{cat.category}</div>
                        <div class="flex flex-wrap gap-2">
                            {#each cat.items as item}
                                <span class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium
                                             bg-dark-600 border border-dark-400 rounded-full text-gray-200
                                             hover:border-accent-purple hover:bg-accent-purple/10
                                             hover:-translate-y-0.5 transition-all duration-300 cursor-default">
                                    <i class="{item.icon} text-accent-purple text-sm"></i> {item.name}
                                </span>
                            {/each}
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </div>
</section>

<!-- ===== SKILLS ===== -->
<section id="skills" class="relative z-10 px-6 py-24">
    <div class="max-w-6xl mx-auto">
        <span class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-purple uppercase tracking-[2px] mb-3">
            <i class="fas fa-code text-[10px]"></i> Skills
        </span>
        <h2 use:reveal class="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 reveal">
            My expertise
        </h2>
        <p use:reveal class="text-gray-400 text-lg max-w-xl mb-12 reveal">
            Technologies and tools I work with on a daily basis.
        </p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {#each d.skills as s}
                <div use:reveal class="card-base card-hover p-6 reveal flex flex-col items-start gap-4 h-full border-t-2 border-t-transparent hover:border-t-accent-purple transition-colors duration-300">
                    <div class="w-12 h-12 rounded-xl bg-dark-700 border border-dark-400 flex items-center justify-center text-accent-purple shadow-inner">
                        <i class="{getSkillIcon(s.name)} text-xl"></i>
                    </div>
                    <div class="flex-1 w-full text-left">
                        <h3 class="font-bold text-lg mb-2 text-gray-100">{s.name}</h3>
                        <p class="text-sm text-gray-400 leading-relaxed">{s.description}</p>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- ===== PROJECTS ===== -->
<section id="projects" class="relative z-10 px-6 py-24">
    <div class="max-w-6xl mx-auto">
        <span class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-purple uppercase tracking-[2px] mb-3">
            <i class="fas fa-rocket text-[10px]"></i> Projects
        </span>
        <h2 use:reveal class="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 reveal">
            Featured work
        </h2>
        <p use:reveal class="text-gray-400 text-lg max-w-xl mb-8 reveal">
            A selection of projects I've built and contributed to.
        </p>
        <div class="flex flex-wrap gap-2 mb-8">
            {#each categories as c}
                <button
                    onclick={() => activeFilter = c}
                    class="px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300
                           {activeFilter === c
                               ? 'bg-accent-purple border-accent-purple text-white'
                               : 'bg-transparent border-dark-400 text-gray-400 hover:bg-accent-purple hover:border-accent-purple hover:text-white'}"
                >{c}</button>
            {/each}
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {#each filteredProjects as p, i (p.title)}
                <div use:reveal class="card-base card-hover overflow-hidden flex flex-col reveal">
                    {#if p.image}
                        <img src={p.image} alt={p.title} class="w-full h-48 object-cover" />
                    {:else}
                        <div class="w-full h-48 bg-linear-to-br {p.gradient} flex items-center justify-center text-white/20 text-5xl">
                            <i class={p.icon}></i>
                        </div>
                    {/if}
                    <div class="p-5 flex flex-col flex-1">
                        <span class="font-mono text-[10px] uppercase tracking-[2px] text-accent-purple mb-1">{p.category}</span>
                        <h3 class="text-lg font-bold mb-1">{p.title}</h3>
                        <p class="text-sm text-gray-400 mb-4 flex-1">{p.description}</p>
                        <div class="flex flex-wrap gap-1.5 mb-4">
                            {#each p.tech as t}
                                <span class="text-[11px] px-2.5 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple font-medium">{t}</span>
                            {/each}
                        </div>
                        <div class="flex gap-4">
                            {#if p.liveUrl}
                                <a href={p.liveUrl} target="_blank" class="text-sm text-gray-400 hover:text-accent-purple transition-colors flex items-center gap-1.5">
                                    <i class="fas fa-external-link-alt text-xs"></i>Live Demo
                                </a>
                            {/if}
                            {#if p.githubUrl}
                                <a href={p.githubUrl} target="_blank" class="text-sm text-gray-400 hover:text-accent-purple transition-colors flex items-center gap-1.5">
                                    <i class="fab fa-github text-xs"></i>Source
                                </a>
                            {/if}
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- ===== EXPERIENCE ===== -->
<section id="experience" class="relative z-10 px-6 py-24">
    <div class="max-w-6xl mx-auto">
        <span class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-purple uppercase tracking-[2px] mb-3">
            <i class="fas fa-briefcase text-[10px]"></i> Experience
        </span>
        <h2 use:reveal class="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 reveal">
            Where I've worked
        </h2>
        <p use:reveal class="text-gray-400 text-lg max-w-xl mb-12 reveal">
            My professional journey and career milestones.
        </p>
        <div class="relative pl-8 border-l-2 border-dark-400 max-w-3xl">
            {#each d.experience as exp}
                <div use:reveal class="relative pb-12 last:pb-0 reveal">
                    <!-- dot -->
                    <div class="absolute -left-[2.45rem] top-1 w-3.5 h-3.5 bg-accent-purple rounded-full
                                ring-4 ring-dark-900 ring-offset-0"></div>
                    <span class="font-mono text-xs text-accent-purple">{exp.date}</span>
                    <div class="card-base card-hover p-5 mt-2">
                        <h3 class="text-lg font-bold">{exp.role}</h3>
                        <p class="text-accent-pink font-semibold text-sm mb-2">{exp.company}</p>
                        <p class="text-sm text-gray-400 mb-3">{exp.description}</p>
                        <div class="flex flex-wrap gap-1.5">
                            {#each exp.tags as t}
                                <span class="text-[11px] px-2.5 py-1 rounded-full bg-accent-pink/10 border border-accent-pink/20 text-accent-pink font-medium">{t}</span>
                            {/each}
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- ===== CONTACT ===== -->
<section id="contact" class="relative z-10 px-6 py-24">
    <div class="max-w-6xl mx-auto">
        <span class="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-purple uppercase tracking-[2px] mb-3">
            <i class="fas fa-envelope text-[10px]"></i> Contact
        </span>
        <h2 use:reveal class="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 reveal">
            Let's connect
        </h2>
        <p use:reveal class="text-gray-400 text-lg max-w-xl mb-12 reveal">
            Have a project in mind? Let's talk about it.
        </p>
        <div class="grid lg:grid-cols-2 gap-12">
            <!-- Info -->
            <div use:reveal class="flex flex-col gap-5 reveal">
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-600 border border-dark-400 text-accent-purple">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div>
                        <span class="block text-[11px] uppercase tracking-widest text-muted font-semibold">Email</span>
                        <span class="font-semibold">{d.contact.email}</span>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-600 border border-dark-400 text-accent-purple">
                        <i class="fas fa-phone"></i>
                    </div>
                    <div>
                        <span class="block text-[11px] uppercase tracking-widest text-muted font-semibold">Phone</span>
                        <span class="font-semibold">{d.contact.phone}</span>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-600 border border-dark-400 text-accent-purple">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                        <span class="block text-[11px] uppercase tracking-widest text-muted font-semibold">Location</span>
                        <span class="font-semibold">{d.contact.location}</span>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-dark-600 border border-dark-400 text-accent-purple">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div>
                        <span class="block text-[11px] uppercase tracking-widest text-muted font-semibold">Availability</span>
                        <span class="font-semibold">{d.contact.availability}</span>
                    </div>
                </div>
            </div>
            <!-- Form -->
            <form use:reveal class="flex flex-col gap-4 reveal" onsubmit={handleFormSubmit}>
                <div class="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Name</label>
                        <input type="text" placeholder="Your name" required class="w-full px-4 py-3 bg-dark-600 border border-dark-400 rounded-xl text-gray-200 placeholder-gray-500 outline-none focus:border-accent-purple focus:ring-2 focus:ring-accent-purple/20 transition-all duration-300" />
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Email</label>
                        <input type="email" placeholder="your@email.com" required class="w-full px-4 py-3 bg-dark-600 border border-dark-400 rounded-xl text-gray-200 placeholder-gray-500 outline-none focus:border-accent-purple focus:ring-2 focus:ring-accent-purple/20 transition-all duration-300" />
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Subject</label>
                    <input type="text" placeholder="What's this about?" required class="w-full px-4 py-3 bg-dark-600 border border-dark-400 rounded-xl text-gray-200 placeholder-gray-500 outline-none focus:border-accent-purple focus:ring-2 focus:ring-accent-purple/20 transition-all duration-300" />
                </div>
                <div>
                    <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Message</label>
                    <textarea rows="5" placeholder="Tell me about your project..." required class="w-full px-4 py-3 bg-dark-600 border border-dark-400 rounded-xl text-gray-200 placeholder-gray-500 outline-none focus:border-accent-purple focus:ring-2 focus:ring-accent-purple/20 transition-all duration-300 resize-y"></textarea>
                </div>
                <button
                    type="submit"
                    class="self-start inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-white
                           bg-linear-to-r from-accent-purple to-accent-pink shadow-lg shadow-accent-purple/30
                           hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-purple/40 transition-all duration-300
                           {formStatus === 'sent' ? 'opacity-80 pointer-events-none' : ''}"
                >
                    {#if formStatus === 'sent'}
                        <i class="fas fa-check"></i> Sent!
                    {:else if formStatus === 'sending'}
                        <div class="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> Sending...
                    {:else}
                        <i class="fas fa-paper-plane"></i> Send Message
                    {/if}
                </button>
            </form>
        </div>
    </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="relative z-10 border-t border-dark-400 px-6 py-8">
    <div class="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
        <span class="text-sm text-muted">{@html d.footer.text}</span>
        <div class="flex gap-2">
            {#each d.socials as s}
                <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    class="w-9 h-9 flex items-center justify-center rounded-lg border border-dark-400 text-gray-400
                           hover:text-accent-purple hover:border-accent-purple hover:bg-accent-purple/10
                           transition-all duration-300 text-sm"
                >
                    <i class={s.icon}></i>
                </a>
            {/each}
        </div>
    </div>
</footer>
