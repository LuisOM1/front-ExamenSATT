import { Routes } from '@angular/router';
import { InicioComponent } from './features/inicio/inicio.component';
import { EmpleadoComponent } from './features/empleado/empleado.component';

export const routes: Routes = [
    {path:'',component:InicioComponent},
    {path:'inicio',component:InicioComponent},
    {path:'empleado/:id',component:EmpleadoComponent},
];
