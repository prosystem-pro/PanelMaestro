import { Component } from '@angular/core';
import { SidebarSastreriaFerreteriaElMismoPrecioComponent } from "../Sidebar/sidebar.component";
import { Entorno } from '../../../Entornos/Entorno';

@Component({
  selector: 'app-inicio-SastreriaFerreteriaElMismoPrecio',
  imports: [SidebarSastreriaFerreteriaElMismoPrecioComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioSastreriaFerreteriaElMismoPrecioComponent {
  NombreEmpresa = Entorno.NombreEmpresaSastreriaFerreteriaElMismoPrecio;
  LogoEmpresa = Entorno.LogoSastreriaFerreteriaElMismoPrecio;
}
