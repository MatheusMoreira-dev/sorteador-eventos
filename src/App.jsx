import "./App.css";

import { FaGear } from "react-icons/fa6";
import { Button } from "./components/ui/button";

import Sorteio from "./pages/Sorteio";

import ParticipantSettings from "@/components/ParticipantSettings";
import AwardSettings from "@/components/AwardSettings";

import { useParticipants } from "@/hooks/useParticipants";

import { ParticipantsProvider } from "@/contexts/ParticipantsContext";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import SnowEffect from "@/components/SnowEffect";

function AppContent() {
  const { participants, winners, saveSettings } = useParticipants();
  const [open, setOpen] = useState(false);

  function handleSaveSettings() {
    saveSettings();
    setOpen(false);
  }

  return (
    <div className="h-dvh overflow-hidden bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat">
      <SnowEffect />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="absolute top-6 right-6">
          <FaGear className="text-black/80" />
        </DialogTrigger>

        <DialogContent>
          <Tabs defaultValue="participants">
            <TabsList>
              <TabsTrigger value="participants">Participantes</TabsTrigger>

              <TabsTrigger value="awards">Prêmios</TabsTrigger>
            </TabsList>

            <TabsContent value="participants">
              <ParticipantSettings />
            </TabsContent>

            <TabsContent value="awards">
              <AwardSettings />
            </TabsContent>
          </Tabs>

          <Button onClick={handleSaveSettings} className="w-full">
            Salvar alterações
          </Button>
        </DialogContent>
      </Dialog>

      <Sorteio title="Sorteio" participants={participants} winners={winners} />
    </div>
  );
}

function App() {
  return (
    <ParticipantsProvider>
      <AppContent />
    </ParticipantsProvider>
  );
}

export default App;
