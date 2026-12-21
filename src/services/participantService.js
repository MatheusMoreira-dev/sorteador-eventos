export async function readParticipantsFile(file) {
  if (!file) {
    throw new Error("Nenhum arquivo selecionado.");
  }

  const extension = file.name.split(".").pop().toLowerCase();

  if (!["txt", "csv"].includes(extension)) {
    throw new Error("Formato inválido. Utilize arquivos .txt ou .csv.");
  }

  const content = await file.text();

  let names = [];

  if (extension === "txt") {
    names = content.split(/\r?\n/);
  } else {
    names = parseCSV(content);
  }

  names = names.map((name) => String(name).trim()).filter(Boolean);

  if (names.length === 0) {
    throw new Error("Nenhum participante foi encontrado no arquivo.");
  }

  return names;
}

function parseCSV(content) {
  const lines = content.split(/\r?\n/).filter((line) => line.trim());

  if (lines.length === 0) return [];

  // Detecta o separador mais utilizado.
  const firstLine = lines[0];

  const separator =
    (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length
      ? ";"
      : ",";

  return lines.map((line) => {
    const columns = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        if (insideQuotes && line[i + 1] === '"') {
          value += '"';
          i++;
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if (char === separator && !insideQuotes) {
        columns.push(value);
        value = "";
      } else {
        value += char;
      }
    }

    columns.push(value);

    return columns[0];
  });
}
