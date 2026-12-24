import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { LoginServicioConstructoraMorgan } from '../Servicios/ConstructoraMorgan/Login';
import { LoginServicioVendedor } from '../Servicios/Vendedor/Login';
import { LoginServicioAjachelTravelAgency } from '../Servicios/AjachelTravelAgency/Login';
import { LoginServicioCevicheriaCastillo } from '../Servicios/CevicheriaCastillo/Login';
import { LoginServicioRestauranteElBistro } from '../Servicios/RestauranteElBistro/Login';
import { LoginServicioSastreriaConfeccionesCreateli } from '../Servicios/SastreriaConfeccionesCreateli/Login';
import { LoginServicioSastreriaAbarroteriaElAmanecer } from '../Servicios/SastreriaAbarroteriaElAmanecer/Login';
import { LoginServicioSastreriaFerreteriaLaBendicionOficial } from '../Servicios/SastreriaFerreteriaLaBendicionOficial/Login';
import { LoginServicioSastreriaMototienda } from '../Servicios/SastreriaMototienda/Login';
import { LoginServicioAgenda } from '../Servicios/Agenda/Login';
import { LoginServicioSastreriaTallerAutomotrizDeLeon } from '../Servicios/SastreriaTallerAutomotrizDeLeon/Login';
import { LoginServicioSastreriaFerreteriaElMismoPrecio } from '../Servicios/SastreriaFerreteriaElMismoPrecio/Login';
import { LoginServicioPuntoVentaPanaderiaPromesaDeDios } from '../Servicios/PuntoVentaPanaderiaPromesaDeDios/Login';
import { LoginServicioPuntoVentaVendedorDemo } from '../Servicios/PuntoVentaVendedorDemo/Login';
import { LoginServicioQualityAssuranceProSystem } from '../Servicios/QualityAssuranceProSystem/Login';
import { LoginServicioSastreriaDemoOficial } from '../Servicios/SastreriaDemoOficial/Login';
import { Entorno } from '../Entornos/Entorno';

@Injectable({
  providedIn: 'root'
})
export class AutorizacionRuta implements CanActivate {

  constructor(
    private LoginConstructoraMorgan: LoginServicioConstructoraMorgan,
    private LoginVendedor: LoginServicioVendedor,
    private LoginAjachelTravelAgency: LoginServicioAjachelTravelAgency,
    private LoginCevicheriaCastillo: LoginServicioCevicheriaCastillo,
    private LoginRestauranteElBistro: LoginServicioRestauranteElBistro,
    private LoginSastreriaConfeccionesCreateli: LoginServicioSastreriaConfeccionesCreateli,
    private LoginSastreriaAbarroteriaElAmanecer: LoginServicioSastreriaAbarroteriaElAmanecer,
    private LoginSastreriaFerreteriaLaBendicionOficial: LoginServicioSastreriaFerreteriaLaBendicionOficial,
    private LoginSastreriaMototienda: LoginServicioSastreriaMototienda,
    private LoginSastreriaTallerAutomotrizDeLeon: LoginServicioSastreriaTallerAutomotrizDeLeon,
    private LoginSastreriaFerreteriaElMismoPrecio: LoginServicioSastreriaFerreteriaElMismoPrecio,
    private LoginAgenda: LoginServicioAgenda,
    private LoginPuntoVentaPanaderiaPromesaDeDios: LoginServicioPuntoVentaPanaderiaPromesaDeDios,
    private LoginPuntoVentaVendedorDemo: LoginServicioPuntoVentaVendedorDemo,
    private LoginQualityAssuranceProSystem: LoginServicioQualityAssuranceProSystem,
    private LoginSastreriaDemoOficial: LoginServicioSastreriaDemoOficial,
    private router: Router) { }


  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const url = state.url;
    const NombreEmpresaConstructoraMorgan: string = Entorno.NombreEmpresaConstructoraMorgan;
    const NombreEmpresaVendedor: string = Entorno.NombreEmpresaVendedor;
    const NombreEmpresaAjachelTravelAgency: string = Entorno.NombreEmpresaAjachelTravelAgency;
    const NombreEmpresaCevicheriaCastillo: string = Entorno.NombreEmpresaCevicheriaCastillo;
    const NombreEmpresaRestauranteElBistro: string = Entorno.NombreEmpresaRestauranteElBistro;
    const NombreEmpresaSastreriaConfeccionesCreateli: string = Entorno.NombreEmpresaSastreriaConfeccionesCreateli;
    const NombreEmpresaSastreriaAbarroteriaElAmanecer: string = Entorno.NombreEmpresaSastreriaAbarroteriaElAmanecer;
    const NombreEmpresaSastreriaFerreteriaLaBendicionOficial: string = Entorno.NombreEmpresaSastreriaFerreteriaLaBendicionOficial;
    const NombreEmpresaSastreriaMototienda: string = Entorno.NombreEmpresaSastreriaMototienda;
    const NombreEmpresaSastreriaTallerAutomotrizDeLeon: string = Entorno.NombreEmpresaSastreriaTallerAutomotrizDeLeon;
    const NombreEmpresaSastreriaFerreteriaElMismoPrecio: string = Entorno.NombreEmpresaSastreriaFerreteriaElMismoPrecio;
    const NombreEmpresaAgenda: string = Entorno.NombreEmpresaAgenda;
    const NombreEmpresaPuntoVentaPanaderiaPromesaDeDios: string = Entorno.NombreEmpresaPuntoVentaPanaderiaPromesaDeDios;
    const NombreEmpresaPuntoVentaVendedorDemo: string = Entorno.NombreEmpresaPuntoVentaVendedorDemo;
    const NombreEmpresaQualityAssuranceProSystem: string = Entorno.NombreEmpresaQualityAssuranceProSystem;
    const NombreEmpresaSastreriaDemoOficial: string = Entorno.NombreEmpresaSastreriaDemoOficial;
    // Detectamos qué servicio de login usar
    if (url.includes(`/${NombreEmpresaConstructoraMorgan}`)) {
      if (this.LoginConstructoraMorgan.ValidarToken()) {
        return true;
      } else {
        this.LoginConstructoraMorgan.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaAjachelTravelAgency}`)) {
      if (this.LoginAjachelTravelAgency.ValidarToken()) {
        return true;
      } else {
        this.LoginAjachelTravelAgency.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaCevicheriaCastillo}`)) {
      if (this.LoginCevicheriaCastillo.ValidarToken()) {
        return true;
      } else {
        this.LoginCevicheriaCastillo.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaRestauranteElBistro}`)) {
      if (this.LoginRestauranteElBistro.ValidarToken()) {
        return true;
      } else {
        this.LoginRestauranteElBistro.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaConfeccionesCreateli}`)) {
      if (this.LoginSastreriaConfeccionesCreateli.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaConfeccionesCreateli.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaAbarroteriaElAmanecer}`)) {
      if (this.LoginSastreriaAbarroteriaElAmanecer.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaAbarroteriaElAmanecer.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaFerreteriaLaBendicionOficial}`)) {
      if (this.LoginSastreriaFerreteriaLaBendicionOficial.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaFerreteriaLaBendicionOficial.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaMototienda}`)) {
      if (this.LoginSastreriaMototienda.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaMototienda.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaTallerAutomotrizDeLeon}`)) {
      if (this.LoginSastreriaTallerAutomotrizDeLeon.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaTallerAutomotrizDeLeon.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaFerreteriaElMismoPrecio}`)) {
      if (this.LoginSastreriaFerreteriaElMismoPrecio.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaFerreteriaElMismoPrecio.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }

    if (url.includes(`/${NombreEmpresaAgenda}`)) {
      if (this.LoginAgenda.ValidarToken()) {
        return true;
      } else {
        this.LoginAgenda.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaPuntoVentaPanaderiaPromesaDeDios}`)) {
      if (this.LoginPuntoVentaPanaderiaPromesaDeDios.ValidarToken()) {
        return true;
      } else {
        this.LoginPuntoVentaPanaderiaPromesaDeDios.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaPuntoVentaVendedorDemo}`)) {
      if (this.LoginPuntoVentaVendedorDemo.ValidarToken()) {
        return true;
      } else {
        this.LoginPuntoVentaVendedorDemo.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }

    if (url.includes(`/${NombreEmpresaQualityAssuranceProSystem}`)) {
      if (this.LoginQualityAssuranceProSystem.ValidarToken()) {
        return true;
      } else {
        this.LoginQualityAssuranceProSystem.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaVendedor}`)) {
      if (this.LoginVendedor.ValidarToken()) {
        return true;
      } else {
        this.LoginVendedor.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }
    if (url.includes(`/${NombreEmpresaSastreriaDemoOficial}`)) {
      if (this.LoginSastreriaDemoOficial.ValidarToken()) {
        return true;
      } else {
        this.LoginSastreriaDemoOficial.EliminarToken();
        this.router.navigate(['/menu']);
        return false;
      }
    }

    console.warn('No coincide con ninguna API conocida, redirigiendo a menú');
    this.router.navigate(['/menu']);
    return false;
  }
}
