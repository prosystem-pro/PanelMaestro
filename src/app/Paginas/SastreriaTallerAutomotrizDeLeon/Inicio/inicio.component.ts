import { Component } from '@angular/core';
import { SidebarSastreriaTallerAutomotrizDeLeonComponent } from "../Sidebar/sidebar.component";
import { Entorno } from '../../../Entornos/Entorno';

@Component({
  selector: 'app-inicio-SastreriaTallerAutomotrizDeLeon',
  imports: [SidebarSastreriaTallerAutomotrizDeLeonComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioSastreriaTallerAutomotrizDeLeonComponent {
  NombreEmpresa = Entorno.NombreEmpresaSastreriaTallerAutomotrizDeLeon;
  LogoEmpresa = Entorno.LogoSastreriaTallerAutomotrizDeLeon;
}
