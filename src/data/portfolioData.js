export const PROFILE = {
  name: 'Vatsal Jaiswal',
  handle: 'vatsalj17',
  githubUrl: 'https://github.com/vatsalj17',
  repoUrl: 'https://github.com/vatsalj17/portfolio',
  linkedinUrl: 'https://linkedin.com/in/vatsalj17',
  email: 'vatsaljaiswal17@gmail.com',
  summaryParagraphs: [
    "I'm a third-year B.Tech CSE student specializing in C, Linux internals, and binary analysis. I build low-level tooling for debugging, ELF construction, and runtime memory instrumentation to understand how software actually executes close to the metal.",
    'I work inside a keyboard-centric Arch Linux and Hyprland setup with Tmux and Neovim. Outside systems programming, I enjoy studying kernel CVEs (such as Dirty Pipe) and solving Sudoku and Chess puzzles.',
  ],
};

export const EDUCATION = {
  institution: 'GL Bajaj Institute of Technology and Management',
  location: 'Greater Noida',
  period: '2024 — 2028',
  degree: 'B.Tech, Computer Science & Engineering (AIML)',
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
    desc: 'Signal-driven ptrace debugger separating ELF/DWARF parsing (libelf/libdwfl), OS/hardware APIs, and Capstone disassembly. Supports PIE/ASLR via /proc/<pid>/maps, rbp backtraces, register/memory read-write, and tab completion.',
    detailLabel: 'Implementation',
    detail: 'Two-layer breakpoint model (logical breakpoint and patched location) injecting int3 (0xCC) via a custom hash table and intrusive pending list; next sets temp breakpoints on line transitions in the current function and its return address.',
    link: 'https://github.com/vatsalj17/vdbg',
  },
  {
    id: 'elf-from-scratch',
    title: 'elf-from-scratch',
    subtitle: 'Manual ELF64 Construction',
    tag: 'C / libelf',
    featured: true,
    desc: 'Six progressive C programs that construct ELF binaries directly via libelf with no compiler or linker: relocatable object files, static executables, PIE binaries, and a dynamically linked executable.',
    detailLabel: 'Implementation',
    detail: 'Patches S + A - P relocations manually and builds .interp, .dynamic, .dynsym, .hash, .plt/.got.plt, and .rela.plt for ld.so lazy binding; verified with readelf, objdump, and ldd.',
    link: 'https://github.com/vatsalj17/elf-from-scratch',
  },
  {
    id: 'heap-tracer',
    title: 'heap-tracer',
    subtitle: 'Runtime Heap Memory Tracer',
    tag: 'C / LD_PRELOAD',
    featured: true,
    desc: 'Shared-library shim and loader that interpose malloc, calloc, realloc, and free via LD_PRELOAD on unmodified target binaries to log allocation activity and detect leaks.',
    detailLabel: 'Implementation',
    detail: 'Resolves real allocators with dlsym(RTLD_NEXT, ...), tracks active (ptr, size) blocks in a linked list to flag leaks and unknown/double-frees, and prints a summary from __attribute__((destructor)) at exit.',
    link: 'https://github.com/vatsalj17/heap-tracer',
  },
  {
    id: 'vsh',
    title: 'vsh',
    subtitle: 'Custom Unix Shell',
    tag: 'C / POSIX',
    featured: true,
    desc: 'Modular shell separating parser, executor, built-ins, signal, and readline modules. Runs commands with fork/execvp, wires </>/>> redirection via dup2, chains multi-stage pipelines, expands env vars, and stores history in ~/.vsh_history.',
    detailLabel: 'Implementation',
    detail: 'Handles SIGINT via sigsetjmp/siglongjmp to interrupt running commands cleanly without killing the shell.',
    link: 'https://github.com/vatsalj17/vsh',
  },
  {
    id: 'c-generics',
    title: 'c-generics',
    subtitle: 'Type-Erased Containers',
    tag: 'C',
    featured: false,
    desc: 'Dependency-free library of generic data structures — vector, hash table, priority queue, queue, and stack — built with void*, memcpy, and memmove instead of macros.',
    detailLabel: 'Implementation',
    detail: 'Stores raw byte copies for contiguous containers and pointer references for hash tables and heaps, with optional caller cleanup callbacks.',
    link: 'https://github.com/vatsalj17/c-generics',
  },
  {
    id: 'c-chatroom',
    title: 'c-chatroom',
    subtitle: 'Multi-Client TCP Chat',
    tag: 'C / Sockets',
    featured: false,
    desc: 'Real-time TCP chat server and client using POSIX sockets and pthreads. Supports usernames, broadcasting, /users lookup, private messaging (/chat via PVTMSG), and colored terminal output.',
    detailLabel: 'Implementation',
    detail: 'Handles concurrent client connections across worker threads and routes direct vs. broadcast messages by socket descriptor and username.',
    link: 'https://github.com/vatsalj17/c-chatroom',
  },
  {
    id: 'arch8',
    title: 'arch8',
    subtitle: '8-Bit Microprogrammed CPU',
    tag: 'Logisim-Evolution',
    featured: false,
    desc: 'Hand-crafted 8-bit CPU designed from first principles with a custom ISA, 5-step microcoded control sequence, flag-based branching, and 16 bytes of memory.',
    detailLabel: 'Implementation',
    detail: 'Built the 16x8 gate-level RAM module entirely from D flip-flops and decoders instead of prebuilt RAM blocks.',
    link: 'https://github.com/vatsalj17/arch8',
  },
  {
    id: 'vzip',
    title: 'VZIP',
    subtitle: 'Huffman File Compressor',
    tag: 'C',
    featured: false,
    desc: 'File compression CLI implementing static Huffman coding from scratch with a custom binary format, magic bytes, frequency table header, and min-heap tree builder.',
    detailLabel: 'Implementation',
    detail: 'Custom BitWriter/BitReader packs unaligned bit sequences through a single-byte accumulator and flushes completed bytes to FILE*.',
    link: 'https://github.com/vatsalj17/vzip',
  },
];

// Additional public repos shown in the interactive terminal filesystem.
export const EXTRA_TERMINAL_PROJECTS = {
  'editor.txt': [
    'editor: Terminal Text Editor in C',
    '--------------------------------',
    'Kilo-inspired TUI editor using raw terminal mode, VT100 escape sequences,',
    'erow line buffers, incremental search, and syntax highlighting.',
    'Repo: https://github.com/vatsalj17/editor',
  ].join('\n'),
  'riceverse.txt': [
    'riceverse: Modular Arch Linux Dotfiles',
    '--------------------------------------',
    'GNU Stow-managed Arch Linux + Hyprland configuration featuring Neovim,',
    'Tmux, Waybar, Foot, Kitty, and custom shell tooling.',
    'Repo: https://github.com/vatsalj17/riceverse',
  ].join('\n'),
  'garbage-collector.txt': [
    'garbage-collector: Refcount vs. Mark-Sweep in C',
    '-----------------------------------------------',
    'Side-by-side implementations of immediate reference counting and',
    'cycle-safe mark-and-sweep over a shared tagged-union object model.',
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
