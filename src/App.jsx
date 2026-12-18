import { useState } from "react";
import "./App.css";
import Sorteio from "./pages/Sorteio";
import { FaGear } from "react-icons/fa6";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

import { FileTextIcon } from "lucide-react";
import { XIcon } from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

function App() {
  const [participants, setParticipants] = useState([
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
  ]);

  const [winners, setWinners] = useState([
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
  ]);

  return (
    <div className="h-dvh overflow-hidden bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat">
      <Dialog>
        <DialogTrigger className="absolute top-6 right-6">
          <FaGear className="text-black/20" />
        </DialogTrigger>

        <DialogContent>
          <Tabs defaultValue="participants">
            <TabsList variant="line">
              <TabsTrigger value="participants">Participantes</TabsTrigger>
              <TabsTrigger value="awards">Prêmios</TabsTrigger>
            </TabsList>

            <TabsContent value="participants">
              <div className="flex flex-col h-80 p-4">
                <p className="text-muted-foreground text-xs mb-3">
                  Coloque o nome dos participantes um embaixo do outro
                </p>

                <Textarea className="flex-1" />

                <p className="text-muted-foreground text-center my-8">Ou</p>

                <Attachment className="w-full">
                  <AttachmentMedia>
                    <FileTextIcon />
                  </AttachmentMedia>
                  <AttachmentContent>
                    <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
                    <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
                  </AttachmentContent>
                  <AttachmentActions>
                    <AttachmentAction aria-label="Remove sales-dashboard.pdf">
                      <XIcon />
                    </AttachmentAction>
                  </AttachmentActions>
                </Attachment>
              </div>
            </TabsContent>

            <TabsContent value="awards">
              <div className="flex flex-col h-80 p-4"></div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <Sorteio title="Prêmio" participants={participants} winners={winners} />
    </div>
  );
}

export default App;
