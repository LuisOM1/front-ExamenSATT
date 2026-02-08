import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { appsettings } from '../../environments/appsettings';
import { Empleado } from '../../models/Empleado';
import { ApiResponse } from '../../models/ApiResponse';
import { EmpleadoCreateUpdate } from '../../models/EmpleadoCreateUpdate';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root'})
export class EmpleadoService {

  private http = inject(HttpClient);
  private apiUrl = `${appsettings.apiUrl}/empleado`;

  constructor() { }

  getAll(): Observable<ApiResponse<Empleado[]>> {
    return this.http.get<ApiResponse<Empleado[]>>(this.apiUrl);
  }

  getById(id: number): Observable<ApiResponse<Empleado>> {
    return this.http.get<ApiResponse<Empleado>>(`${this.apiUrl}/${id}`);
  }

  create(dto: EmpleadoCreateUpdate): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(this.apiUrl, dto);
  }

  update(id: number, dto: EmpleadoCreateUpdate): Observable<ApiResponse<string>> {
    return this.http.put<ApiResponse<string>>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<ApiResponse<string>> {
    return this.http.delete<ApiResponse<string>>(`${this.apiUrl}/${id}`);
  }
}
