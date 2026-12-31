export const PROFILE = {
  name: 'Vatsal Jaiswal',
  handle: 'vatsalj17',
  githubUrl: 'https://github.com/vatsalj17',
  repoUrl: 'https://github.com/vatsalj17/portfolio',
  linkedinUrl: 'https://linkedin.com/in/vatsalj17',
  email: 'vatsaljaiswal17@gmail.com',
  summaryParagraphs: [
    'Third-year CSE student. Mostly write C and spend too much time poking around Linux internals and binaries. I like rebuilding things like debuggers, ELF generators, and memory tracers from scratch because just reading about them never really sticks.',
    'Daily driver is Arch Linux with Hyprland, Tmux, and Neovim. Outside of breaking things in C, I read up on old kernel CVEs like Dirty Pipe and waste time on Sudoku and Chess puzzles.',
  ],
};

export const EDUCATION = {
  institution: 'GL Bajaj Institute of Technology and Management',
  url: 'https://www.glbitm.org/',
  location: 'Greater Noida',
  locationUrl: 'https://www.google.com/maps/search/?api=1&query=Greater+Noida',
  period: '2024 - 2028',
  degree: 'B.Tech, Computer Science & Engineering (AIML)',
  degreeUrl: 'https://www.glbitm.org/cse-ai-mi-admission-open/',
  coursework: 'Theory of Computation, Computer Networks, Database Management Systems, Algorithms.',
};

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: [
      { name: 'C', url: 'https://en.wikipedia.org/wiki/C_(programming_language)' },
      { name: 'C++', url: 'https://en.wikipedia.org/wiki/C%2B%2B' },
      { name: 'x86/x64 Assembly', url: 'https://wiki.osdev.org/Assembly' },
      { name: 'Python', url: 'https://www.python.org/' },
      { name: 'Bash', url: 'https://www.gnu.org/software/bash/' },
    ],
  },
  {
    title: 'Systems & Runtime',
    items: [
      { name: 'Linux Internals', url: 'https://docs.kernel.org/' },
      { name: 'ptrace', url: 'https://man7.org/linux/man-pages/man2/ptrace.2.html' },
      { name: 'Signals', url: 'https://man7.org/linux/man-pages/man7/signal.7.html' },
      { name: 'POSIX Threads', url: 'https://man7.org/linux/man-pages/man7/pthreads.7.html' },
      { name: 'Sockets', url: 'https://man7.org/linux/man-pages/man7/socket.7.html' },
    ],
  },
  {
    title: 'Binary Analysis & Security',
    items: [
      { name: 'ELF', url: 'https://man7.org/linux/man-pages/man5/elf.5.html' },
      { name: 'DWARF', url: 'https://dwarfstd.org/' },
      { name: 'elfutils (libelf/libdw)', url: 'https://sourceware.org/elfutils/' },
      { name: 'Capstone', url: 'https://www.capstone-engine.org/' },
      { name: 'binutils', url: 'https://www.gnu.org/software/binutils/' },
      { name: 'GDB', url: 'https://www.sourceware.org/gdb/' },
      { name: 'pwndbg', url: 'https://pwndbg.re/' },
      { name: 'Rizin', url: 'https://rizin.re/' },
      { name: 'PIE/ASLR', url: 'https://en.wikipedia.org/wiki/Address_space_layout_randomization' },
      { name: 'glibc malloc internals', url: 'https://sourceware.org/glibc/wiki/MallocInternals' },
    ],
  },
  {
    title: 'Tools & Workflow',
    items: [
      { name: 'Git', url: 'https://git-scm.com/' },
      { name: 'GNU Make', url: 'https://www.gnu.org/software/make/' },
      { name: 'Docker', url: 'https://www.docker.com/' },
      { name: 'Valgrind', url: 'https://valgrind.org/' },
      { name: 'ASan/UBSan', url: 'https://wiki.osdev.org/Undefined_Behavior_Sanitization' },
      { name: 'Arch Linux', url: 'https://archlinux.org/' },
      { name: 'Neovim', url: 'https://neovim.io/' },
      { name: 'Tmux', url: 'https://github.com/tmux/tmux/wiki' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'vdbg',
    title: 'vdbg',
    subtitle: 'Linux Debugger from Scratch',
    tag: 'C23',
    featured: true,
    desc: 'A Linux debugger built from scratch in C using ptrace, libelf/libdwfl, and Capstone. Made it to understand how debuggers actually work, and it works well enough. Handles PIE/ASLR via /proc/<pid>/maps, rbp backtraces, registers/memory, and tab completion.',
    detailLabel: 'Under the hood',
    detail: 'Two-layer breakpoints (breakpoint_t and bp_location_t) so multiple breakpoints can share one patched 0xCC byte, backed by a custom hashmap and pending list. next drops temp breakpoints on every line in the current function plus the return address.',
    link: 'https://github.com/vatsalj17/vdbg',
  },
  {
    id: 'elf-from-scratch',
    title: 'elf-from-scratch',
    subtitle: 'Manual ELF64 Construction',
    tag: 'C / libelf',
    featured: true,
    desc: 'Six small C programs that hand-build ELF files with libelf, no compiler or linker involved. Starts with a plain .o file and works up to static executables, PIE, and dynamic linking.',
    detailLabel: 'Under the hood',
    detail: 'Manually patches S + A - P relocations and builds .interp, .dynamic, .dynsym, .hash, .plt/.got.plt, and .rela.plt for ld.so lazy binding. Checked everything with readelf, objdump, and ldd.',
    link: 'https://github.com/vatsalj17/elf-from-scratch',
  },
  {
    id: 'heap-tracer',
    title: 'heap-tracer',
    subtitle: 'Runtime Heap Memory Tracer',
    tag: 'C / LD_PRELOAD',
    featured: true,
    desc: 'An LD_PRELOAD shim and loader that intercept malloc, calloc, realloc, and free on unmodified binaries. Lets you watch heap activity and spot leaks without recompiling or dragging out Valgrind.',
    detailLabel: 'Under the hood',
    detail: 'Grabs the real functions via dlsym(RTLD_NEXT, ...), keeps live (ptr, size) entries in a linked list to flag leaks and unknown/double frees, and dumps a summary at exit from __attribute__((destructor)).',
    link: 'https://github.com/vatsalj17/heap-tracer',
  },
  {
    id: 'vsh',
    title: 'vsh',
    subtitle: 'Custom Unix Shell',
    tag: 'C / POSIX',
    featured: true,
    desc: 'My custom Unix shell, split into parser, executor, builtins, signals, and prompt modules. Handles fork/execvp, </>/>> redirection with dup2, pipes, env vars, and persistent history in ~/.vsh_history.',
    detailLabel: 'Under the hood',
    detail: 'Uses sigsetjmp/siglongjmp on SIGINT so Ctrl+C kills whatever command is running instead of closing the shell.',
    link: 'https://github.com/vatsalj17/vsh',
  },
  {
    id: 'c-generics',
    title: 'c-generics',
    subtitle: 'Type-Erased Containers',
    tag: 'C',
    featured: false,
    desc: 'Small, dependency-free library of generic C containers (vector, hash table, priority queue, queue, and stack). No macros or magic, just void*, memcpy, and memmove.',
    detailLabel: 'Under the hood',
    detail: 'vector, stack, and queue store copies of your elements; priority_queue and hashtable store pointers. Some structures take cleanup callbacks if you need to free nested stuff.',
    link: 'https://github.com/vatsalj17/c-generics',
  },
  {
    id: 'c-chatroom',
    title: 'c-chatroom',
    subtitle: 'Multi-Client TCP Chat',
    tag: 'C / Sockets',
    featured: false,
    desc: 'A multi-client TCP chat server and client in C using POSIX sockets and pthreads. Supports usernames, broadcasting, /users, private chats (/chat via PVTMSG), and colored terminal output.',
    detailLabel: 'Under the hood',
    detail: 'Worker threads handle concurrent clients, tracking active socket fds and usernames to route broadcasts vs. direct messages.',
    link: 'https://github.com/vatsalj17/c-chatroom',
  },
  {
    id: 'arch8',
    title: 'arch8',
    subtitle: '8-Bit Microprogrammed CPU',
    tag: 'Logisim-Evolution',
    featured: false,
    desc: 'An 8-bit CPU built from scratch in Logisim-Evolution with a custom ISA, a 5-step microcoded control unit, flag-based branching, and 16 bytes of memory.',
    detailLabel: 'Under the hood',
    detail: "Skipped Logisim's prebuilt RAM block and built the 16x8 RAM out of D flip-flops and decoders.",
    link: 'https://github.com/vatsalj17/arch8',
  },
  {
    id: 'vzip',
    title: 'VZIP',
    subtitle: 'Huffman File Compressor',
    tag: 'C',
    featured: false,
    desc: 'A file compression CLI implementing static Huffman coding from scratch. Has its own binary header with magic bytes, a frequency table, and a min-heap tree builder.',
    detailLabel: 'Under the hood',
    detail: 'Custom BitWriter and BitReader pack unaligned bits into a single-byte buffer and flush each finished byte straight to FILE*.',
    link: 'https://github.com/vatsalj17/vzip',
  },
];

// Additional public repos shown in the interactive terminal filesystem.
export const EXTRA_TERMINAL_PROJECTS = {
  'editor.txt': [
    'editor: Terminal Text Editor in C',
    '--------------------------------',
    'Kilo-inspired TUI editor in C using raw terminal mode, VT100 escape',
    'sequences, erow line buffers, search, and syntax highlighting.',
    'Basically a cheap version of nano.',
    'Repo: https://github.com/vatsalj17/editor',
  ].join('\n'),
  'riceverse.txt': [
    'riceverse: Arch Linux Dotfiles',
    '------------------------------',
    'My Arch Linux + Hyprland dotfiles managed with GNU Stow so I can',
    'deploy just the pieces I want (Neovim, Tmux, Waybar, Foot, Kitty,',
    'and shell scripts).',
    'Repo: https://github.com/vatsalj17/riceverse',
  ].join('\n'),
  'garbage-collector.txt': [
    'garbage-collector: Refcount vs. Mark-Sweep in C',
    '-----------------------------------------------',
    'Two C garbage collectors built side by side to compare them:',
    'immediate reference counting vs. cycle-safe mark-and-sweep,',
    'sharing the same tagged-union object model.',
    'Repo: https://github.com/vatsalj17/garbage-collector',
  ].join('\n'),
};

export const buildTerminalFileSystem = () => {
  const projectFiles = {};
  for (const project of PROJECTS) {
    const titleLine = `${project.title}: ${project.subtitle} (${project.tag})`;
    const lines = [
      titleLine,
      '-'.repeat(titleLine.length),
      project.desc,
      '',
      `${project.detailLabel}: ${project.detail}`,
      `Repo: ${project.link}`,
    ];
    projectFiles[`${project.id}.txt`] = lines.join('\n');
  }
  Object.assign(projectFiles, EXTRA_TERMINAL_PROJECTS);

  const skillsText = SKILL_GROUPS.map(
    (g) => `${g.title}: ${g.items.map((item) => item.name).join(', ')}`
  ).join('\n');

  return {
    projects: { type: 'dir', contents: projectFiles },
    'skills.txt': { type: 'file', content: skillsText },
    'education.txt': {
      type: 'file',
      content: `${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.period})\n${EDUCATION.degree}\nCoursework: ${EDUCATION.coursework}`,
    },
    'about.txt': { type: 'file', content: PROFILE.summaryParagraphs.join('\n\n') },
    'contact.txt': {
      type: 'file',
      content: `GitHub: ${PROFILE.githubUrl}\nLinkedIn: ${PROFILE.linkedinUrl}\nEmail: ${PROFILE.email}`,
    },
  };
};
