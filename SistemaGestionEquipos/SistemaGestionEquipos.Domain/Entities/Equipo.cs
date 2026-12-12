using SistemaGestionEquipos.Domain.Core;

namespace SistemaGestionEquipos.Domain.Entities
{
    public class Equipo : BaseEntity
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Marca { get; set; } = string.Empty;
        public string Modelo { get; set; } = string.Empty;
        public string Estado { get; set; } = string.Empty;

        public int? EmpleadoId { get; set; }
        public Empleado? Empleado { get; set; }

        public Equipo()
        {
        }

        public Equipo(string nombre, string marca, string modelo)
        {
            Nombre = nombre;
            Marca = marca;
            Modelo = modelo;
            Estado = "Disponible";
        }

        public override string ObtenerDescripcion()
        {
            return $"{Nombre} - {Marca} {Modelo}";
        }

        public string ObtenerDescripcion(bool incluirEstado)
        {
            return incluirEstado
                ? $"{ObtenerDescripcion()} - {Estado}"
                : ObtenerDescripcion();
        }
    }
}