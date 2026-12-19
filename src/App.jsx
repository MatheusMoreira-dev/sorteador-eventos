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

import { Button } from "./components/ui/button";

import { FileTextIcon } from "lucide-react";
import { XIcon } from "lucide-react";
import { PiUploadSimpleBold } from "react-icons/pi";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "./components/ui/input";

function App() {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDragEnter(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();

    // Evita fechar ao passar por elementos filhos
    if (e.currentTarget.contains(e.relatedTarget)) return;

    setIsDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;

    if (files.length > 0) {
      console.log(files[0]);
    }
  }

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
          <FaGear className="text-black/80" />
        </DialogTrigger>

        <DialogContent>
          <Tabs defaultValue="participants">
            <TabsList variant="line">
              <TabsTrigger value="participants">Participantes</TabsTrigger>
              <TabsTrigger value="awards">Prêmios</TabsTrigger>
            </TabsList>

            <TabsContent value="participants">
              <p className="my-1 text-foreground text-sm">
                Total: {participants.length}
              </p>

              <div
                className="bg-muted/20 flex flex-col gap-4 h-80 p-6 rounded-2xl border-2 border-dashed"
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="text-center flex  mx-auto gap-2">
                  <PiUploadSimpleBold size="20" />

                  <div>
                    <p className="text-sm">Envie um arquivo</p>
                    <p className="text-xs text-muted-foreground">.txt .csv</p>
                  </div>
                </div>

                <p className="text-muted-foreground text-center text-xs">ou</p>

                <div className="min-h-0 flex-1 flex flex-col gap-2">
                  <p className="text-muted-foreground text-xs">
                    Coloque o nome dos participantes um embaixo do outro
                  </p>

                  <Textarea className="flex-1 scrollbar-thin scrollbar-thumb-accent-foreground" />
                </div>
              </div>

              <Button className="w-full my-3">Salvar</Button>

              {isDragging && (
                <div className="absolute inset-0 z-50 bg-primary/10 backdrop-blur-sm border-2 border-primary rounded-2xl flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <PiUploadSimpleBold size={32} className="text-primary" />
                    <p className="font-medium text-primary">
                      Solte o arquivo aqui
                    </p>
                  </div>
                </div>
              )}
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
