import { AnimatePresence, motion } from 'framer-motion';
import { X, TestTube2 } from 'lucide-react';
import { useDnaStore } from '@/store/dna-store';
import { dnaData } from '@/lib/dna-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
export function InformationPanel() {
  const selectedId = useDnaStore((s) => s.selectedComponentId);
  const setSelectedId = useDnaStore((s) => s.setSelectedComponentId);
  const isMobile = useIsMobile();
  const data = selectedId ? dnaData[selectedId] : null;
  const handleClose = () => setSelectedId(null);
  const panelContent = (
    <div className="flex flex-col h-full">
      <AnimatePresence mode="wait">
        {data ? (
          <motion.div
            key={data.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col"
          >
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-2xl font-bold text-foreground">{data.name}</CardTitle>
              {!isMobile && (
                <Button variant="ghost" size="icon" onClick={handleClose} aria-label="Close panel">
                  <X className="h-5 w-5" />
                </Button>
              )}
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-6 text-lg text-muted-foreground">
              <p className="font-medium text-foreground">{data.description}</p>
              <ul className="space-y-4">
                {data.details.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <TestTube2 className="h-5 w-5 mr-3 mt-1.5 flex-shrink-0 text-teal-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </motion.div>
        ) : (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center text-center h-full p-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg mb-6">
              <TestTube2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Explore the Helix</h3>
            <p className="text-muted-foreground max-w-xs">Click on any part of the DNA model to learn more about its structure and function.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
  if (isMobile) {
    return (
      <Drawer open={!!selectedId} onOpenChange={(open) => !open && handleClose()}>
        <DrawerContent className="h-[75vh] bg-background/95 backdrop-blur-sm">
          <div className="overflow-y-auto">
            {panelContent}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Card className="h-full shadow-2xl bg-background/80 backdrop-blur-sm border-border/50 overflow-hidden">
      {panelContent}
    </Card>
  );
}