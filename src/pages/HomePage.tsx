import { InteractiveDnaModel } from '@/components/dna/InteractiveDnaModel';
import { InformationPanel } from '@/components/dna/InformationPanel';
import { ThemeToggle } from '@/components/ThemeToggle';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function HomePage() {
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-background text-foreground relative font-sans">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-950 -z-10" />
      <header className="flex-shrink-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Nucleus
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center space-x-2"
          >
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/cloudflare-hck/nucleus-dna-explorer" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <ThemeToggle className="relative top-0 right-0" />
          </motion.div>
        </div>
      </header>
      <main className="flex-1 flex flex-col md:flex-row items-stretch overflow-hidden max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:space-x-8">
        <div className="flex-1 md:flex-[2] min-h-0 flex items-center justify-center animate-float">
          <InteractiveDnaModel />
        </div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="hidden md:block md:flex-1 min-w-0"
        >
          <InformationPanel />
        </motion.div>
        {/* Mobile view uses a drawer, which is handled inside InformationPanel */}
        <div className="md:hidden">
            <InformationPanel />
        </div>
      </main>
      <footer className="text-center py-4 text-sm text-muted-foreground">
        <p>Built with ❤️ by Cloudflare</p>
      </footer>
    </div>
  );
}