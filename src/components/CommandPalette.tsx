import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Rocket,
  Zap,
  FileText,
  Code2,
  Mail,
  FileDown,
  Copy,
  Palette,
  ExternalLink,
  Check,
  Terminal,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { useTheme } from '@/contexts/ThemeContext';
import { toast } from 'sonner';

interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ open: controlledOpen, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  const navigate = useNavigate();
  const { themes, currentTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, setOpen]);

  const runCommand = (action: () => void) => {
    setOpen(false);
    action();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('sanjayias91@gmail.com');
    toast.success('Email copied to clipboard: sanjayias91@gmail.com');
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command, page, project, or theme..." />
      <CommandList className="max-h-[400px]">
        <CommandEmpty>No matching commands found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => navigate('/'))}>
            <Home className="mr-2 h-4 w-4 text-primary" />
            <span>Home</span>
            <CommandShortcut>G H</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/about'))}>
            <User className="mr-2 h-4 w-4 text-primary" />
            <span>About & Journey</span>
            <CommandShortcut>G A</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/projects'))}>
            <Rocket className="mr-2 h-4 w-4 text-primary" />
            <span>Projects & Case Studies</span>
            <CommandShortcut>G P</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/skills'))}>
            <Zap className="mr-2 h-4 w-4 text-primary" />
            <span>Skills & Certifications</span>
            <CommandShortcut>G S</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/articles'))}>
            <FileText className="mr-2 h-4 w-4 text-primary" />
            <span>Articles & Insights</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/profiles'))}>
            <Code2 className="mr-2 h-4 w-4 text-primary" />
            <span>Coding Profiles</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate('/contact'))}>
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Contact Sanjay</span>
            <CommandShortcut>G C</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Featured Live Projects">
          <CommandItem
            onSelect={() =>
              runCommand(() => window.open('https://printflow-order-management-frontend.vercel.app/', '_blank', 'noopener,noreferrer'))
            }
          >
            <Terminal className="mr-2 h-4 w-4 text-cyan-400" />
            <span>PrintFlow — Print Shop Command Center</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runCommand(() => window.open('https://buzzer-app-five.vercel.app/', '_blank', 'noopener,noreferrer'))
            }
          >
            <Zap className="mr-2 h-4 w-4 text-emerald-400" />
            <span>BUZZER.IO — Real-Time Quiz Buzzer</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runCommand(() => window.open('https://resume-builder-pro-gilt.vercel.app/', '_blank', 'noopener,noreferrer'))
            }
          >
            <FileText className="mr-2 h-4 w-4 text-violet-400" />
            <span>Resume Builder & Analyzer Pro</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runCommand(copyEmail)}>
            <Copy className="mr-2 h-4 w-4 text-primary" />
            <span>Copy Email Address</span>
            <CommandShortcut>sanjayias91@gmail.com</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runCommand(() => {
                const link = document.createElement('a');
                link.href = '/resume.pdf';
                link.download = 'SANJAY_R_Resume.pdf';
                link.click();
                toast.success('Downloading SANJAY_R_Resume.pdf');
              })
            }
          >
            <FileDown className="mr-2 h-4 w-4 text-primary" />
            <span>Download Resume (PDF)</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runCommand(() => window.open('https://github.com/Sjking2025/', '_blank', 'noopener,noreferrer'))
            }
          >
            <Code2 className="mr-2 h-4 w-4 text-primary" />
            <span>Open GitHub Profile</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Switch Theme">
          {themes.map((theme) => (
            <CommandItem key={theme.id} onSelect={() => runCommand(() => setTheme(theme.id))}>
              <Palette className="mr-2 h-4 w-4" style={{ color: theme.preview.primary }} />
              <span>Theme: {theme.name}</span>
              {currentTheme.id === theme.id && <Check className="ml-auto h-4 w-4 text-primary" />}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
