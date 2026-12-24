import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginServicioConstructoraMorgan } from './ConstructoraMorgan/Login';
import { LoginServicioVendedor } from './Vendedor/Login';
import { LoginServicioAjachelTravelAgency } from './AjachelTravelAgency/Login';
import { LoginServicioCevicheriaCastillo } from './CevicheriaCastillo/Login';
import { LoginServicioRestauranteElBistro } from './RestauranteElBistro/Login';
import { LoginServicioSastreriaConfeccionesCreateli } from './SastreriaConfeccionesCreateli/Login';
import { LoginServicioSastreriaAbarroteriaElAmanecer } from './SastreriaAbarroteriaElAmanecer/Login';
import { LoginServicioSastreriaFerreteriaLaBendicionOficial } from './SastreriaFerreteriaLaBendicionOficial/Login';
import { LoginServicioSastreriaMototienda } from './SastreriaMototienda/Login';
import { LoginServicioSastreriaTallerAutomotrizDeLeon } from './SastreriaTallerAutomotrizDeLeon/Login';
import { LoginServicioSastreriaFerreteriaElMismoPrecio } from './SastreriaFerreteriaElMismoPrecio/Login';
import { LoginServicioAgenda } from './Agenda/Login';
import { LoginServicioPuntoVentaPanaderiaPromesaDeDios } from './PuntoVentaPanaderiaPromesaDeDios/Login';
import { LoginServicioPuntoVentaVendedorDemo } from './PuntoVentaVendedorDemo/Login';
import { LoginServicioQualityAssuranceProSystem } from './QualityAssuranceProSystem/Login';
import { LoginServicioSastreriaDemoOficial } from './SastreriaDemoOficial/Login';
import { catchError } from 'rxjs';
import { throwError } from 'rxjs';
import { Router } from '@angular/router';
import { Entorno } from '../../app/Entornos/Entorno';

export const AutorizacionInterceptor: HttpInterceptorFn = (Solicitud, Siguiente) => {

  const router = inject(Router);

  const servicios = [
    { url: Entorno.ApiUrlConstructoraMorgan, login: inject(LoginServicioConstructoraMorgan) },
    { url: Entorno.ApiUrlVendedor, login: inject(LoginServicioVendedor) },
    { url: Entorno.ApiUrlAjachelTravelAgency, login: inject(LoginServicioAjachelTravelAgency) },
    { url: Entorno.ApiUrlCevicheriaCastillo, login: inject(LoginServicioCevicheriaCastillo) },
    { url: Entorno.ApiUrlRestauranteElBistro, login: inject(LoginServicioRestauranteElBistro) },
    { url: Entorno.ApiUrlSastreriaConfeccionesCreateli, login: inject(LoginServicioSastreriaConfeccionesCreateli) },
    { url: Entorno.ApiUrlSastreriaAbarroteriaElAmanecer, login: inject(LoginServicioSastreriaAbarroteriaElAmanecer) },
    { url: Entorno.ApiUrlSastreriaFerreteriaLaBendicionOficial, login: inject(LoginServicioSastreriaFerreteriaLaBendicionOficial) },
    { url: Entorno.ApiUrlSastreriaMototienda, login: inject(LoginServicioSastreriaMototienda) },
    { url: Entorno.ApiUrlSastreriaTallerAutomotrizDeLeon, login: inject(LoginServicioSastreriaTallerAutomotrizDeLeon) },
    { url: Entorno.ApiUrlSastreriaFerreteriaElMismoPrecio, login: inject(LoginServicioSastreriaFerreteriaElMismoPrecio) },
    { url: Entorno.ApiUrlAgenda, login: inject(LoginServicioAgenda) },
    { url: Entorno.ApiUrlPuntoVentaPanaderiaPromesaDeDios, login: inject(LoginServicioPuntoVentaPanaderiaPromesaDeDios) },
    { url: Entorno.ApiUrlPuntoVentaVendedorDemo, login: inject(LoginServicioPuntoVentaVendedorDemo) },
    { url: Entorno.ApiUrlQualityAssuranceProSystem, login: inject(LoginServicioQualityAssuranceProSystem) },
    { url: Entorno.ApiUrlSastreriaDemoOficial, login: inject(LoginServicioSastreriaDemoOficial) }
  ];

  const url = Solicitud.url;

  // Buscar el servicio correspondiente
  const servicio = servicios.find(s => url.includes(s.url));

  // Obtener token
  const token = servicio?.login.ObtenerToken();

  // Adjuntar token si existe
  if (token) {
    Solicitud = Solicitud.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return Siguiente(Solicitud).pipe(

    catchError(error => {

      if (error.status === 401) {

        console.warn('Token expirado o inválido');

        if (servicio) {
          servicio.login.EliminarToken();

          if (router.url !== '/menu') {
            router.navigate(['/menu']);
          }
        }

      }

      return throwError(() => error);

    })

  );
};