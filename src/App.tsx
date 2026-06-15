import { format } from "date-fns"
import { DataTable } from "./components/DataTable"
import type { User } from "./types/User"

type Estado =
  | { tipo: "cargando" }
  | { tipo: "exito" }
  | { tipo: "error" }

function manejarEstado(estado: Estado): string {

  switch (estado.tipo) {

    case "cargando":
      return "Cargando"

    case "exito":
      return "Éxito"

    case "error":
      return "Error"

    default: {
      const exhaustiveCheck: never = estado
      return exhaustiveCheck
    }
  }
}

function App() {

  const usuarios: User[] = [
    {
      id: 1,
      nombre: "Enzo",
      email: "enzo@email.com",
      activo: true
    },
    {
      id: 2,
      nombre: "Juan",
      email: "juan@email.com",
      activo: false
    }
  ]

  const usuarioEditable: Partial<User> = {
    nombre: "Pedro"
  }

  console.log(usuarioEditable)

  const estadoActual: Estado = {
    tipo: "exito"
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React + TypeScript</h1>

      <p>
        Fecha actual: {format(new Date(), "dd/MM/yyyy")}
      </p>

      <p>
        Estado: {manejarEstado(estadoActual)}
      </p>

      <DataTable
        data={usuarios}
        columns={[
          { key: "id", title: "ID" },
          { key: "nombre", title: "Nombre" },
          { key: "email", title: "Email" },
          { key: "activo", title: "Activo" }
        ]}
      />
    </div>
  )
}

export default App