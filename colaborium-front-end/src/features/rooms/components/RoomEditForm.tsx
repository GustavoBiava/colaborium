import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { useState } from "react";
import type { RoomResponse } from "../types/RoomResponse";
import { RoomFurnitureSelector } from "./RoomFurnitureSelector";
import Placeholder from "@/assets/sync2.jpeg";

const DESCRIPTION_LIMIT = 500;

type RoomFormProps = {
  onSubmit: (data: FormData) => void;
  room?: RoomResponse;
};

export default function RoomEditForm({ onSubmit, room }: RoomFormProps) {
  const [description, setDescription] = useState(room?.descricao ?? "");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onSubmit(formData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      id="room-edit-form"
      className="grid grid-cols-[2fr_2fr] gap-10 flex-1 min-h-0"
    >
      <div>
        <img src={Placeholder} className="h-[95%]" />
      </div>

      <div className="grid grid-cols-2 gap-4 content-start items-start min-h-0 overflow-x-hidden overflow-y-auto h-[80%] pr-2">
        <div className="col-span-2 flex flex-col gap-2">
          <Label htmlFor="nome" className="mt-2">
            Nome:
          </Label>
          <Input
            id="nome"
            name="nome"
            type="text"
            placeholder="Nome da sala"
            defaultValue={room?.nome ?? ""}
            autoComplete="name"
            required
            className="bg-transparent text-black placeholder:text-gray-600 p-1"
          />
        </div>

        <div className="col-span-2 flex flex-col gap-2">
          <Label htmlFor="localizacao" className="mt-2">
            Localização:
          </Label>
          <Input
            id="localizacao"
            name="localizacao"
            type="text"
            placeholder="Localização"
            defaultValue={room?.localizacao ?? ""}
            required
            className="bg-transparent text-black placeholder:text-gray-600 p-1"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="capacidade" className="mt-3">
            Capacidade:
          </Label>
          <Input
            id="capacidade"
            name="capacidade"
            type="number"
            placeholder="0"
            defaultValue={room?.capacidade ?? ""}
            required
            min={0}
            className="bg-transparent text-black placeholder:text-gray-500 p-1"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="valor" className="mt-3">
            Valor:
          </Label>
          <Input
            id="valor"
            name="valor"
            type="number"
            placeholder="0"
            defaultValue={room?.valor ?? ""}
            required
            min={0}
            step="0.01"
            className="bg-transparent text-black placeholder:text-gray-500 p-1"
          />
        </div>

        <div className="col-span-2 flex flex-col gap-2">
          <Label htmlFor="descricao" className="mt-3">
            Descrição:
          </Label>
          <Textarea
            id="descricao"
            name="descricao"
            defaultValue={room?.descricao ?? ""}
            required
            maxLength={DESCRIPTION_LIMIT}
            onChange={(event) => setDescription(event.target.value)}
            className="mt-2 break-words resize-none w-full h-32"
          />
          <span
            className={`self-end text-xs ${description.length >= DESCRIPTION_LIMIT ? "text-red-500" : "text-muted-foreground"}`}
          >
            {description.length} / {DESCRIPTION_LIMIT}
          </span>
        </div>

        <div className="col-span-2">
          <RoomFurnitureSelector room={room} />
        </div>
      </div>
    </form>
  );
}
