import { Select } from "@mantine/core";

export default function MorosidadForm() {
  return (
    <form>
      <Select
        label="Programa"
        data={[
          { value: "Sistemas", label: "Sistemas" },
          { value: "Contabilidad", label: "Contabilidad" },
          { value: "Idiomas", label: "Idiomas" },
        ]}
      />
    </form>
  );
}
