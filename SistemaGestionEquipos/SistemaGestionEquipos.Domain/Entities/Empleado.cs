using SistemaGestionEquipos.Domain.Core;

namespace SistemaGestionEquipos.Domain.Entities
{
    public class Empleado : BaseEntity
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Apellido { get; set; } = string.Empty;
        public string Departamento { get; set; } = string.Empty;
        public string Correo { get; set; } = string.Empty;

        public Empleado()
        {
        }

        public Empleado(string nombre, string apellido,
                        string departamento, string correo)
        {
            Nombre = nombre;
            Apellido = apellido;
            Departamento = departamento;
            Correo = correo;
        }

        public override string ObtenerDescripcion()
        {
            return $"{Nombre} {Apellido}";
        }

        public string ObtenerDescripcion(bool incluirDepartamento)
        {
            return incluirDepartamento
                ? $"{ObtenerDescripcion()} - {Departamento}"
                : ObtenerDescripcion();
        }
    }
}