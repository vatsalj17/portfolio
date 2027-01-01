import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { buildTerminalFileSystem, PROFILE } from '../data/portfolioData';
import {
  ACCENT_NAMES,
  FLAVORS,
  FLAVOR_NAMES,
  applyTheme,
  getSavedTheme,
  hexToRgb,
} from '../data/theme';

const NEOFETCH_LOGO = [
  '       /\\',
  '      /  \\',
  '     /\\   \\',
  '    /      \\',
  '   /   ,,   \\',
  '  /   |  |   \\',
  " /_-''    ''-_\\",
].join('\n');

const NEOFETCH_INFO = [
  { text: `${PROFILE.handle}@portfolio`, highlight: true },
  { text: '-------------------' },
  { text: 'OS: Arch Linux x86_64' },
  { text: 'WM: Hyprland' },
  { text: 'Shell: vsh' },
  { text: 'Editor: Neovim' },
  { text: 'Focus: C, Linux & Binary Analysis' },
];

const NeofetchBlock = () => (
  <div className="mb-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-xs sm:text-sm leading-snug text-ctp-subtext0">
    <pre className="whitespace-pre text-accent-secondary leading-[1.25] shrink-0 font-mono">
      {NEOFETCH_LOGO}
    </pre>
    <div className="flex flex-col gap-0.5 min-w-0">
      {NEOFETCH_INFO.map((row) => (
        <div
          key={row.text}
          className={row.highlight ? 'text-accent-primary font-bold' : undefined}
        >
          {row.text}
        </div>
      ))}
    </div>
  </div>
);

const BOOT_SEQUENCE = [
  `[    0.000000] Linux version 6.8.0-zen (${PROFILE.handle}@portfolio) (gcc (GCC) 14.2.1) #1 ZEN SMP PREEMPT`,
  '[    0.012341] Command line: initrd=\\initramfs-linux-zen.img root=/dev/nvme0n1 rw',
  '[    0.045012] x86/cpu: Booting SMP configuration...',
  '[    0.089123] Memory: 32768K/32768K available',
  '[    0.150000] SMBIOS 3.3.0 present.',
  '[    0.200111] vdbg: initializing ptrace hooks...',
  '[    0.301222] systemd[1]: Reached target Graphical Interface.',
  'Starting vsh (V Shell)...',
];

const COMMANDS = [
  'help',
  'neofetch',
  'ls',
  'cat',
  'cd',
  'pwd',
  'echo',
  'theme',
  'flavor',
  'accent',
  'clear',
  'whoami',
  'sudo',
  'matrix',
  'exit',
];

function normalizePath(cwd, rawPath = '') {
  if (!rawPath || rawPath === '~') return '/';
  const expanded = rawPath.startsWith('~/') ? `/${rawPath.slice(2)}` : rawPath;
  const combined = expanded.startsWith('/') ? expanded : `${cwd}/${expanded}`;
  const parts = [];
  for (const segment of combined.split('/')) {
    if (!segment || segment === '.') continue;
    if (segment === '..') parts.pop();
    else parts.push(segment);
  }
  return parts.length === 0 ? '/' : `/${parts.join('/')}`;
}

function resolveNode(fsRoot, absPath) {
  if (absPath === '/') return { type: 'dir', contents: fsRoot };
  const parts = absPath.split('/').filter(Boolean);
  let node = { type: 'dir', contents: fsRoot };

  for (const part of parts) {
    if (!node || typeof node === 'string' || node.type !== 'dir') return null;
    const next = node.contents[part];
    if (next === undefined) return null;
    node = typeof next === 'string' ? { type: 'file', content: next } : next;
  }

  return node;
}

const MatrixEffect = ({ onExit }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%#&_(),.;:?!\\|{}<>[]^~';
    const fontSize = 16;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const columns = Math.max(1, Math.floor(canvas.width / fontSize));
      drops = Array.from({ length: columns }, (_, i) => drops[i] ?? 1);
    };

    resize();
    window.addEventListener('resize', resize);

    const { flavor } = getSavedTheme();
    const palette = FLAVORS[flavor] || FLAVORS.mocha;
    const [cr, cg, cb] = hexToRgb(palette.crust);

    const interval = window.setInterval(() => {
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, 0.06)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = palette.green;
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 33);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-ctp-crust flex items-center justify-center cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        onExit();
      }}
    >
      <canvas ref={canvasRef} className="block" />
      <div className="absolute top-4 right-4 text-accent-green font-mono text-xs bg-black/60 px-3 py-1.5 rounded border border-accent-green/30">
        Press ESC or click to return
      </div>
    </div>
  );
};

const TerminalOverlay = ({ onClose }) => {
  const fileSystem = useMemo(() => buildTerminalFileSystem(), []);
  const [history, setHistory] = useState([]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cwd, setCwd] = useState('/');
  const [isBooting, setIsBooting] = useState(true);
  const [bootText, setBootText] = useState([]);
  const [matrixMode, setMatrixMode] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const closeTimerRef = useRef(null);

  const requestClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, 160);
  }, [isClosing, onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer;

    const wait = (ms) =>
      new Promise((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const runBoot = async () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        for (const line of BOOT_SEQUENCE) {
          await wait(Math.random() * 75 + 25);
          if (cancelled) return;
          setBootText((prev) => [...prev, line]);
        }
        await wait(220);
        if (cancelled) return;
      }
      setIsBooting(false);
      setHistory([
        { type: 'neofetch' },
        { type: 'output', text: 'Type `help` for available commands. Press ESC or `exit` to close.' },
      ]);
    };

    runBoot();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (matrixMode) setMatrixMode(false);
      else requestClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [matrixMode, requestClose]);

  const focusInputAtEnd = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  const setCommandText = useCallback(
    (value) => {
      const el = inputRef.current;
      if (!el) return;
      el.textContent = value;
      focusInputAtEnd();
    },
    [focusInputAtEnd]
  );

  const getCommandText = () => inputRef.current?.textContent ?? '';

  useEffect(() => {
    if (!isBooting && !matrixMode && !isClosing) {
      focusInputAtEnd();
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isBooting, matrixMode, isClosing, focusInputAtEnd]);

  const submitCurrentCommand = () => {
    const current = getCommandText();
    handleCommand(current);
    setCommandText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitCurrentCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setCommandText(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setCommandText(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommandText('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = getCommandText();
      const parts = current.split(' ');
      const lastWord = parts[parts.length - 1];

      if (parts.length === 1) {
        const matches = COMMANDS.filter((c) => c.startsWith(lastWord));
        if (matches.length === 1) {
          setCommandText(`${matches[0]} `);
        }
        return;
      }

      if (parts[0] === 'theme' || parts[0] === 'flavor') {
        const matches = FLAVOR_NAMES.filter((name) => name.startsWith(lastWord.toLowerCase()));
        if (matches.length === 1) {
          parts[parts.length - 1] = matches[0];
          setCommandText(parts.join(' '));
        }
        return;
      }

      if (parts[0] === 'accent') {
        const matches = ACCENT_NAMES.filter((name) => name.startsWith(lastWord.toLowerCase()));
        if (matches.length === 1) {
          parts[parts.length - 1] = matches[0];
          setCommandText(parts.join(' '));
        }
        return;
      }

      if (['cat', 'cd', 'ls'].includes(parts[0])) {
        const slashIdx = lastWord.lastIndexOf('/');
        const dirPrefix = slashIdx >= 0 ? lastWord.slice(0, slashIdx + 1) : '';
        const namePrefix = slashIdx >= 0 ? lastWord.slice(slashIdx + 1) : lastWord;
        const basePath = dirPrefix ? normalizePath(cwd, dirPrefix) : cwd;
        const dirNode = resolveNode(fileSystem, basePath);
        if (dirNode?.type !== 'dir') return;

        const matches = Object.keys(dirNode.contents).filter((name) => name.startsWith(namePrefix));
        if (matches.length === 1) {
          const match = matches[0];
          const isDir = typeof dirNode.contents[match] !== 'string' && dirNode.contents[match].type === 'dir';
          parts[parts.length - 1] = `${dirPrefix}${match}${isDir ? '/' : ''}`;
          setCommandText(parts.join(' '));
        }
      }
    }
  };

  const handleBeforeInput = (e) => {
    const inputType = e.nativeEvent?.inputType;
    if (inputType === 'insertParagraph' || inputType === 'insertLineBreak') {
      e.preventDefault();
      submitCurrentCommand();
    }
  };

  const handleInput = (e) => {
    const raw = e.currentTarget.textContent ?? '';
    if (raw.includes('\n') || raw.includes('\r')) {
      const cleaned = raw.replace(/[\r\n]+/g, '');
      handleCommand(cleaned);
      setCommandText('');
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData?.getData('text/plain') ?? '').replace(/[\r\n]+/g, ' ');
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    range.deleteContents();
    const node = document.createTextNode(text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    const promptPrefix = `${PROFILE.handle}@portfolio:${cwd}$`;

    if (!trimmed) {
      setHistory((prev) => [...prev, { type: 'input', prompt: promptPrefix, cmd: '' }]);
      return;
    }

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const args = trimmed.split(/\s+/);
    const command = args[0].toLowerCase();
    let output = '';

    switch (command) {
      case 'help':
        output = [
          'Available commands:',
          '  help            Show this message',
          '  neofetch        System info',
          '  ls [path]       List directory contents',
          '  cd [path]       Change directory',
          '  cat <file>      Read file',
          '  pwd             Print working directory',
          '  echo <text>     Print text',
          '  theme [name]    Switch Catppuccin flavor',
          '  accent [name]   Switch accent color',
          '  whoami          Print current user',
          '  clear           Clear terminal',
          '  matrix          Enter the matrix',
          '  exit            Close terminal',
        ].join('\n');
        break;
      case 'theme':
      case 'flavor': {
        const current = getSavedTheme();
        const requested = args[1]?.toLowerCase();
        if (!requested) {
          output = `current: ${current.flavor}\navailable: ${FLAVOR_NAMES.join(', ')}`;
        } else if (FLAVOR_NAMES.includes(requested)) {
          applyTheme(requested, current.accent);
          output = `theme set to ${requested}`;
        } else {
          output = `unknown flavor: ${args[1]}\navailable: ${FLAVOR_NAMES.join(', ')}`;
        }
        break;
      }
      case 'accent': {
        const current = getSavedTheme();
        const requested = args[1]?.toLowerCase();
        if (!requested) {
          output = `current: ${current.accent}\navailable: ${ACCENT_NAMES.join(', ')}`;
        } else if (ACCENT_NAMES.includes(requested)) {
          applyTheme(current.flavor, requested);
          output = `accent set to ${requested}`;
        } else {
          output = `unknown accent: ${args[1]}\navailable: ${ACCENT_NAMES.join(', ')}`;
        }
        break;
      }
      case 'neofetch':
        setHistory((prev) => [
          ...prev,
          { type: 'input', prompt: promptPrefix, cmd: trimmed },
          { type: 'neofetch' },
        ]);
        return;
      case 'whoami':
        output = PROFILE.handle;
        break;
      case 'pwd':
        output = cwd;
        break;
      case 'echo':
        output = args.slice(1).join(' ');
        break;
      case 'ls': {
        const targetPath = normalizePath(cwd, args[1] || '.');
        const node = resolveNode(fileSystem, targetPath);
        if (!node) {
          output = `ls: cannot access '${args[1]}': No such file or directory`;
        } else if (node.type === 'file') {
          output = args[1];
        } else {
          output = Object.entries(node.contents)
            .map(([name, item]) =>
              typeof item === 'string' || item.type === 'file' ? name : `${name}/`
            )
            .join('  ');
        }
        break;
      }
      case 'cd': {
        const targetPath = normalizePath(cwd, args[1] || '~');
        const node = resolveNode(fileSystem, targetPath);
        if (!node) {
          output = `vsh: cd: ${args[1]}: No such file or directory`;
        } else if (node.type !== 'dir') {
          output = `vsh: cd: ${args[1]}: Not a directory`;
        } else {
          setCwd(targetPath);
        }
        break;
      }
      case 'cat': {
        if (!args[1]) {
          output = 'cat: missing operand';
          break;
        }
        const targetPath = normalizePath(cwd, args[1]);
        const node = resolveNode(fileSystem, targetPath);
        if (!node) {
          output = `cat: ${args[1]}: No such file or directory`;
        } else if (node.type === 'dir') {
          output = `cat: ${args[1]}: Is a directory`;
        } else {
          output = node.content;
        }
        break;
      }
      case 'sudo':
        if (args[1] === 'rm' && args[2] === '-rf' && args[3] === '/') {
          output = 'Nice try. This is a read-only portfolio.';
        } else {
          output = `${PROFILE.handle} is not in the sudoers file. This incident will be reported.`;
        }
        break;
      case 'matrix':
        setMatrixMode(true);
        return;
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        requestClose();
        return;
      default:
        output = `vsh: command not found: ${command}`;
    }

    setHistory((prev) => [
      ...prev,
      { type: 'input', prompt: promptPrefix, cmd: trimmed },
      ...(output ? [{ type: 'output', text: output }] : []),
    ]);
  };

  const canDrag = useMemo(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: fine)').matches),
    []
  );

  return (
    <div
      className={`fixed inset-0 bg-ctp-crust/80 backdrop-blur-sm z-50 flex justify-center items-center p-2.5 sm:p-4 transition-opacity duration-150 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={requestClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
    >
      {matrixMode ? (
        <MatrixEffect onExit={() => setMatrixMode(false)} />
      ) : (
        <motion.div
          drag={canDrag}
          dragMomentum={false}
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={
            isClosing
              ? { opacity: 0, scale: 0.96, y: 12 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[860px] h-[72vh] sm:h-[540px] max-h-[84vh] bg-ctp-base/95 backdrop-blur-md border border-ctp-surface0 rounded-lg shadow-2xl flex flex-col font-mono text-xs sm:text-sm md:text-base overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={`bg-ctp-mantle border-b border-ctp-surface0 px-3 sm:px-4 py-2.5 flex items-center justify-between select-none ${
              canDrag ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            <div className="flex gap-2 items-center">
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close terminal"
                className="w-3 h-3 rounded-full bg-accent-red hover:opacity-80 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              />
              <span className="w-3 h-3 rounded-full bg-accent-yellow" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-accent-green" aria-hidden="true" />
            </div>
            <span className="text-xs text-ctp-subtext0 font-medium">
              {PROFILE.handle}@portfolio:{cwd}
            </span>
            <div className="w-12" aria-hidden="true" />
          </div>

          <div
            className="p-3 sm:p-4 flex-1 overflow-y-auto flex flex-col gap-1 text-ctp-text relative"
            onClick={() => {
              if (!window.getSelection()?.toString()) focusInputAtEnd();
            }}
          >
            <div className="pointer-events-none absolute inset-0 scanlines opacity-20 z-10" aria-hidden="true" />

            {isBooting ? (
              <div className="text-ctp-subtext0 whitespace-pre-wrap flex flex-col gap-1 text-xs">
                {bootText.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                <div className="animate-pulse">_</div>
              </div>
            ) : (
              <>
                {history.map((line, i) =>
                  line.type === 'neofetch' ? (
                    <NeofetchBlock key={i} />
                  ) : line.type === 'input' ? (
                    <div key={i} className="break-all">
                      <span className="text-accent-green">{line.prompt}</span>
                      {line.cmd ? (
                        <>
                          {' '}
                          <span className="text-ctp-text">{line.cmd}</span>
                        </>
                      ) : null}
                    </div>
                  ) : (
                    <div
                      key={i}
                      className="text-ctp-subtext0 whitespace-pre-wrap break-words mb-2 leading-relaxed"
                    >
                      {line.text}
                    </div>
                  )
                )}
                <div className="flex text-ctp-text">
                  <span className="mr-2 text-accent-green shrink-0">
                    {PROFILE.handle}@portfolio:{cwd}$
                  </span>
                  <div className="flex-1 min-w-0">
                    <div
                      ref={inputRef}
                      role="textbox"
                      tabIndex={0}
                      contentEditable="plaintext-only"
                      suppressContentEditableWarning
                      onKeyDown={handleKeyDown}
                      onBeforeInput={handleBeforeInput}
                      onInput={handleInput}
                      onPaste={handlePaste}
                      aria-label="Terminal command input"
                      aria-multiline="false"
                      className="block w-full min-h-[1.4em] bg-transparent outline-none border-none text-ctp-text caret-accent-primary whitespace-pre-wrap break-all"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="send"
                      inputMode="text"
                    />
                  </div>
                </div>
                <div ref={bottomRef} className="pb-4" />
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TerminalOverlay;
