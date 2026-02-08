export class DateFormatUtil {
  
  /**
   * Convierte "YYYY-MM-DD" (Angular/Input) a "DD/MM/YYYY" (Backend)
   */
  static toBackend(fecha: string): string {
    if (!fecha || !fecha.includes('-')) return fecha;
    const [year, month, day] = fecha.split('-');
    return `${day}/${month}/${year}`;
  }

  /**
   * Convierte "DD/MM/YYYY" (Backend) a "YYYY-MM-DD" (Angular/Input)
   */
  static toInput(fecha: string): string {
    if (!fecha || !fecha.includes('/')) return fecha;
    const [day, month, year] = fecha.split('/');
    return `${year}-${month}-${day}`;
  }
}