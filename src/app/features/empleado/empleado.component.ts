import { Component, Input, OnInit, inject } from '@angular/core';

import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {FormBuilder,FormGroup,ReactiveFormsModule} from '@angular/forms';
import { EmpleadoService } from '../../core/services/empleado.service';
import { Router } from '@angular/router';
import { EmpleadoCreateUpdate } from '../../models/EmpleadoCreateUpdate';
import { MatSelectModule } from '@angular/material/select';
import { DateFormatUtil } from '../../utils/DateFormatUtil';


@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,ReactiveFormsModule,MatSelectModule],
  templateUrl: './empleado.component.html',
  styleUrl: './empleado.component.css'
})
export class EmpleadoComponent implements OnInit {

  @Input('id') idEmpleado! : number;
  private empleadoServicio = inject(EmpleadoService);
  public formBuild = inject(FormBuilder);

  public formEmpleado:FormGroup = this.formBuild.group({
    nombreCompleto: [''],
    correo:[''],
    sueldo:[0],
    fechaContrato: [new Date().toISOString().split('T')[0]], // Fecha de hoy por defecto
    idArea: [2] // Sistemas por defecto
  });

  constructor(private router:Router){}

  ngOnInit(): void {
  // Verificamos que idEmpleado sea mayor a 0 (el string '0' o null pueden fallar)
  if (this.idEmpleado && this.idEmpleado != 0) {
    
    // USAR getById en lugar de getAll
    this.empleadoServicio.getById(this.idEmpleado).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const emp = res.data; // Aquí está el objeto Empleado
          
          this.formEmpleado.patchValue({
            // Ajustar los nombres según tu interfaz Empleado (fullName, email)
            nombreCompleto: emp.fullName, 
            correo: emp.email,
            sueldo: emp.sueldo, 
            area: emp.areaNombre
          });
        }
      },
      error: (err) => {
        console.error('Error al cargar empleado:', err);
      }
    });
  }
}

guardar() {
  // 1. Extraer valores del formulario
  const formValue = this.formEmpleado.value;
  const nombreCompleto = formValue.nombreCompleto || '';
  
  // 2. Separar Nombre y Apellido de forma segura
  const partes = nombreCompleto.trim().split(' ');
  const nombre = partes[0] || 'Nuevo';
  const apellido = partes.slice(1).join(' ') || 'Empleado';

  // 3. Crear el objeto con el formato EXACTO que pide tu Backend
  const objeto: EmpleadoCreateUpdate = {
    idArea: formValue.idArea || 2, // Usa el valor del combo o 2 por defecto
    nombEmpl: nombre,
    apeEmpl: apellido,
    emaiEmpl: formValue.correo,
    suelEmpl: parseFloat(formValue.sueldo), // Asegura que sea número
    fechIngr: DateFormatUtil.toBackend(formValue.fechIngr)
  };

  // 4. Decidir si Crear (POST) o Editar (PUT)
  // IMPORTANTE: Asegúrate de que idEmpleado sea tratado como número
  if (Number(this.idEmpleado) === 0) {
    // CREAR
    this.empleadoServicio.create(objeto).subscribe({
      next: (res) => {
        if (res.success) {
          this.router.navigate(["/"]);
        } else {
          alert("Error al crear: " + res.message);
        }
      },
      error: (err) => console.log("Error en POST:", err)
    });
  } else {
    // EDITAR (Solo si idEmpleado > 0)
    this.empleadoServicio.update(this.idEmpleado, objeto).subscribe({
      next: (res) => {
        if (res.success) {
          this.router.navigate(["/"]);
        }
      },
      error: (err) => console.log("Error en PUT:", err)
    });
  }
}


volver(){
  this.router.navigate(["/"]);
}


}
