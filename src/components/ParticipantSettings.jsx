import { useState, useRef } from "react";

import { useParticipants } from "@/hooks/useParticipants";
import { readParticipantsFile } from "@/services/participantService";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { PiUploadSimpleBold } from "react-icons/pi";

export default function ParticipantSettings() {
  const fileInputRef = useRef(null);
  const dragCounter = useRef(0);

  const { participantsDraft, setParticipantsDraft, updateParticipants } =
    useParticipants();

  const [isDragging, setIsDragging] = useState(false);

  function handleDragEnter(e) {
    e.preventDefault();
    e.stopPropagation();

    if (dragCounter.current === 0) {
      setIsDragging(true);
    }

    dragCounter.current++;
  }

  function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();

    dragCounter.current--;

    if (dragCounter.current <= 0) {
      dragCounter.current = 0;
      setIsDragging(false);
    }
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();

    e.dataTransfer.dropEffect = "copy";
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();

    dragCounter.current = 0;
    setIsDragging(false);

    const file = e.dataTransfer.files[0];

    if (file) {
      handleFile(file);
    }
  }

  async function handleFile(file) {
    if (!file) return;

    try {
      const names = await readParticipantsFile(file);
      setParticipantsDraft(names.join("\n"));
    } catch (error) {
      alert(error.message);
    }
  }

  function handleFileChange(e) {
    const file = e.target.files[0];

    if (file) {
      handleFile(file);
    }

    e.target.value = "";
  }

  const total = participantsDraft
    .split(/\r?\n/)
    .filter((name) => name.trim()).length;

  return (
    <div className="relative">
      <p className="my-1 text-foreground text-sm">Total: {total}</p>

      <div
        className="bg-muted/20 flex flex-col gap-4 h-80 p-6 rounded-2xl border-2 border-dashed"
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <label className="text-center flex mx-auto gap-2 cursor-pointer">
          <PiUploadSimpleBold size="20" />

          <div>
            <p className="text-sm">Envie um arquivo</p>
            <p className="text-xs text-muted-foreground">.txt .csv</p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv,text/plain,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <p className="text-muted-foreground text-center text-xs">ou</p>

        <div className="min-h-0 flex-1 flex flex-col gap-2">
          <p className="text-muted-foreground text-xs">
            Coloque o nome dos participantes um embaixo do outro.
          </p>

          <Textarea
            value={participantsDraft}
            onChange={(e) => setParticipantsDraft(e.target.value)}
            placeholder="Digite os nomes..."
            className="flex-1 scrollbar-thin scrollbar-thumb-accent-foreground"
          />
        </div>
      </div>

      {isDragging && (
        <div className="absolute inset-0 z-50 bg-primary/10 backdrop-blur-sm border-2 border-primary rounded-2xl flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-2">
            <PiUploadSimpleBold size={32} className="text-primary" />
            <p className="font-medium text-primary">Solte o arquivo aqui</p>
          </div>
        </div>
      )}
    </div>
  );
}
