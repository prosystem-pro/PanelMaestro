import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Entorno } from '../../Entornos/Entorno';
// ********************** C.A.R.R.I.T.O--W.E.B **********************
import { PagoServicioConstructoraMorgan } from '../../Servicios/ConstructoraMorgan/PagoServicio';

import { PagoServicioAjachelTravelAgency } from '../../Servicios/AjachelTravelAgency/PagoServicio';
import { PagoServicioCevicheriaCastillo } from '../../Servicios/CevicheriaCastillo/PagoServicio';
import { PagoServicioRestauranteElBistro } from '../../Servicios/RestauranteElBistro/PagoServicio';
// ********************** S.A.S.T.R.E.R.I.A.S ***********************
import { PagoServicioSastreriaConfeccionesCreateli } from '../../Servicios/SastreriaConfeccionesCreateli/PagoServicio';
import { PagoServicioSastreriaAbarroteriaElAmanecer } from '../../Servicios/SastreriaAbarroteriaElAmanecer/PagoServicio';
import { PagoServicioSastreriaFerreteriaLaBendicionOficial } from '../../Servicios/SastreriaFerreteriaLaBendicionOficial/PagoServicio';
import { PagoServicioSastreriaMototienda } from '../../Servicios/SastreriaMototienda/PagoServicio';
import { PagoServicioSastreriaTallerAutomotrizDeLeon } from '../../Servicios/SastreriaTallerAutomotrizDeLeon/PagoServicio';
import { PagoServicioSastreriaFerreteriaElMismoPrecio } from '../../Servicios/SastreriaFerreteriaElMismoPrecio/PagoServicio';

// ********************** A.G.E.N.D.A ******************************* 
import { PagoServicioAgenda } from '../../Servicios/Agenda/PagoServicio';
// ********************** P.U.N.T.O.V.E.N.T.A *********************** 
import { PagoServicioPuntoVentaPanaderiaPromesaDeDios } from '../../Servicios/PuntoVentaPanaderiaPromesaDeDios/PagoServicio';
import { PagoServicioPuntoVentaVendedorDemo } from '../../Servicios/PuntoVentaVendedorDemo/PagoServicio';
// ******************* P.R.O.P.I.O.S ******************************** 
import { PagoServicioQualityAssuranceProSystem } from '../../Servicios/QualityAssuranceProSystem/PagoServicio';
// ********************** D.E.M.O *********************************** 
import { PagoServicioVendedor } from '../../Servicios/Vendedor/PagoServicio';
import { PagoServicioSastreriaDemoOficial } from '../../Servicios/SastreriaDemoOficial/PagoServicio';


// ********************** C.A.R.R.I.T.O--W.E.B **********************
import { InformacionBd_ServicioConstructoraMorgan } from '../../Servicios/ConstructoraMorgan/InformacionBd_Servicio';
import { InformacionBd_ServicioAjachelTravelAgency } from '../../Servicios/AjachelTravelAgency/InformacionBd_Servicio';
import { InformacionBd_ServicioCevicheriaCastillo } from '../../Servicios/CevicheriaCastillo/InformacionBd_Servicio';
import { InformacionBd_ServicioRestauranteElBistro } from '../../Servicios/RestauranteElBistro/InformacionBd_Servicio';
// ********************** S.A.S.T.R.E.R.I.A.S ***********************
import { InformacionBd_ServicioSastreriaConfeccionesCreateli } from '../../Servicios/SastreriaConfeccionesCreateli/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaAbarroteriaElAmanecer } from '../../Servicios/SastreriaAbarroteriaElAmanecer/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaFerreteriaLaBendicionOficial } from '../../Servicios/SastreriaFerreteriaLaBendicionOficial/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaMototienda } from '../../Servicios/SastreriaMototienda/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaTallerAutomotrizDeLeon } from '../../Servicios/SastreriaTallerAutomotrizDeLeon/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaFerreteriaElMismoPrecio } from '../../Servicios/SastreriaFerreteriaElMismoPrecio/InformacionBd_Servicio';
// ********************** A.G.E.N.D.A ******************************* 
import { InformacionBd_ServicioAgenda } from '../../Servicios/Agenda/InformacionBd_Servicio';
// ********************** P.U.N.T.O.V.E.N.T.A *********************** 
import { InformacionBd_ServicioPuntoVentaPanaderiaPromesaDeDios } from '../../Servicios/PuntoVentaPanaderiaPromesaDeDios/InformacionBd_Servicio';
import { InformacionBd_ServicioPuntoVentaVendedorDemo } from '../../Servicios/PuntoVentaVendedorDemo/InformacionBd_Servicio';
// ******************* P.R.O.P.I.O.S ******************************** 
import { InformacionBd_ServicioQualityAssuranceProSystem } from '../../Servicios/QualityAssuranceProSystem/InformacionBd_Servicio';
// ********************** D.E.M.O *********************************** 
import { InformacionBd_ServicioVendedor } from '../../Servicios/Vendedor/InformacionBd_Servicio';
import { InformacionBd_ServicioSastreriaDemoOficial } from '../../Servicios/SastreriaDemoOficial/InformacionBd_Servicio';


import { AfterViewInit, Component, ElementRef } from '@angular/core';
import { AlertaServicio } from '../../Servicios/Alerta-Servicio';
import { SpinnerGlobalComponent } from '../../Componentes/spinner-global/spinner-global.component';



@Component({
  selector: 'app-menu',
  imports: [CommonModule, FormsModule, SpinnerGlobalComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  Spinner: boolean = false;
  // ********************** C.A.R.R.I.T.O--W.E.B **********************
  //PROMESA DE DIOS
  NombreEmpresaConstructoraMorgan: string = Entorno.NombreEmpresaConstructoraMorgan;
  LogoEmpresaConstructoraMorgan: string = Entorno.LogoConstructoraMorgan;
  ResumenPagosConstructoraMorgan: any = null;
  AnioSeleccionadoConstructoraMorgan = new Date().getFullYear();
  PaginaConstructoraMorgan: number = 0;
  InformacionBdConstructoraMorgan: any = null;
  //AJACHEL TRAVEL AGENCY
  NombreEmpresaAjachelTravelAgency: string = Entorno.NombreEmpresaAjachelTravelAgency;
  LogoEmpresaAjachelTravelAgency: string = Entorno.LogoAjachelTravelAgency;
  ResumenPagosAjachelTravelAgency: any = null;
  AnioSeleccionadoAjachelTravelAgency = new Date().getFullYear();
  PaginaAjachelTravelAgency: number = 0;
  InformacionBdAjachelTravelAgency: any = null;
  //CEVICHERIA CASTILLO
  NombreEmpresaCevicheriaCastillo: string = Entorno.NombreEmpresaCevicheriaCastillo;
  LogoEmpresaCevicheriaCastillo: string = Entorno.LogoCevicheriaCastillo;
  ResumenPagosCevicheriaCastillo: any = null;
  AnioSeleccionadoCevicheriaCastillo = new Date().getFullYear();
  PaginaCevicheriaCastillo: number = 0;
  InformacionBdCevicheriaCastillo: any = null;
  //RESTAURANTE EL BISTRO
  NombreEmpresaRestauranteElBistro: string = Entorno.NombreEmpresaRestauranteElBistro;
  LogoEmpresaRestauranteElBistro: string = Entorno.LogoRestauranteElBistro;
  ResumenPagosRestauranteElBistro: any = null;
  AnioSeleccionadoRestauranteElBistro = new Date().getFullYear();
  PaginaRestauranteElBistro: number = 0;
  InformacionBdRestauranteElBistro: any = null;
  // ********************** S.A.S.T.R.E.R.I.A.S ***********************
  //SASTRERIA CONFECCIONES CREATELI
  NombreEmpresaSastreriaConfeccionesCreateli: string = Entorno.NombreEmpresaSastreriaConfeccionesCreateli;
  LogoEmpresaSastreriaConfeccionesCreateli: string = Entorno.LogoSastreriaConfeccionesCreateli;
  ResumenPagosSastreriaConfeccionesCreateli: any = null;
  AnioSeleccionadoSastreriaConfeccionesCreateli = new Date().getFullYear();
  PaginaSastreriaConfeccionesCreateli: number = 0;
  InformacionBdSastreriaConfeccionesCreateli: any = null;
  //SASTRERIA ABARROTERIA EL AMANECER
  NombreEmpresaSastreriaAbarroteriaElAmanecer: string = Entorno.NombreEmpresaSastreriaAbarroteriaElAmanecer;
  LogoEmpresaSastreriaAbarroteriaElAmanecer: string = Entorno.LogoSastreriaAbarroteriaElAmanecer;
  ResumenPagosSastreriaAbarroteriaElAmanecer: any = null;
  AnioSeleccionadoSastreriaAbarroteriaElAmanecer = new Date().getFullYear();
  PaginaSastreriaAbarroteriaElAmanecer: number = 0;
  InformacionBdSastreriaAbarroteriaElAmanecer: any = null;
  //SASTRERIA FERRETERIA LA BENDICION OFICIAL
  NombreEmpresaSastreriaFerreteriaLaBendicionOficial: string = Entorno.NombreEmpresaSastreriaFerreteriaLaBendicionOficial;
  LogoEmpresaSastreriaFerreteriaLaBendicionOficial: string = Entorno.LogoSastreriaFerreteriaLaBendicionOficial;
  ResumenPagosSastreriaFerreteriaLaBendicionOficial: any = null;
  AnioSeleccionadoSastreriaFerreteriaLaBendicionOficial = new Date().getFullYear();
  PaginaSastreriaFerreteriaLaBendicionOficial: number = 0;
  InformacionBdSastreriaFerreteriaLaBendicionOficial: any = null;
  //SASTRERIA MOTOTIENDA
  NombreEmpresaSastreriaMototienda: string = Entorno.NombreEmpresaSastreriaMototienda;
  LogoEmpresaSastreriaMototienda: string = Entorno.LogoSastreriaMototienda;
  ResumenPagosSastreriaMototienda: any = null;
  AnioSeleccionadoSastreriaMototienda = new Date().getFullYear();
  PaginaSastreriaMototienda: number = 0;
  InformacionBdSastreriaMototienda: any = null;
  //SASTRERIA TALLER AUTOMOTRIZ DE LEON
  NombreEmpresaSastreriaTallerAutomotrizDeLeon: string = Entorno.NombreEmpresaSastreriaTallerAutomotrizDeLeon;
  LogoEmpresaSastreriaTallerAutomotrizDeLeon: string = Entorno.LogoSastreriaTallerAutomotrizDeLeon;
  ResumenPagosSastreriaTallerAutomotrizDeLeon: any = null;
  AnioSeleccionadoSastreriaTallerAutomotrizDeLeon = new Date().getFullYear();
  PaginaSastreriaTallerAutomotrizDeLeon: number = 0;
  InformacionBdSastreriaTallerAutomotrizDeLeon: any = null;
  //SASTRERIA FERRETERIA EL MISMO PRECIO
  NombreEmpresaSastreriaFerreteriaElMismoPrecio: string = Entorno.NombreEmpresaSastreriaFerreteriaElMismoPrecio
  LogoEmpresaSastreriaFerreteriaElMismoPrecio: string = Entorno.LogoSastreriaFerreteriaElMismoPrecio;
  ResumenPagosSastreriaFerreteriaElMismoPrecio: any = null;
  AnioSeleccionadoSastreriaFerreteriaElMismoPrecio = new Date().getFullYear()
  PaginaSastreriaFerreteriaElMismoPrecio: number = 0;
  InformacionBdSastreriaFerreteriaElMismoPrecio: any = null;

  // ********************** A.G.E.N.D.A *******************************
  //AGENDA
  NombreEmpresaAgenda: string = Entorno.NombreEmpresaAgenda;
  LogoEmpresaAgenda: string = Entorno.LogoAgenda;
  ResumenPagosAgenda: any = null;
  AnioSeleccionadoAgenda = new Date().getFullYear();
  PaginaAgenda: number = 0;
  InformacionBdAgenda: any = null;
  // ********************** P.U.N.T.O.V.E.N.T.A *********************** 
  //PUNTO VENTA PANADERIA PROMESA DE DIOS
  NombreEmpresaPuntoVentaPanaderiaPromesaDeDios: string = Entorno.NombreEmpresaPuntoVentaPanaderiaPromesaDeDios;
  NombreEmpresaPuntoVentaVendedorDemo: string = Entorno.NombreEmpresaPuntoVentaVendedorDemo;
  LogoEmpresaPuntoVentaPanaderiaPromesaDeDios: string = Entorno.LogoPuntoVentaPanaderiaPromesaDeDios;
  LogoEmpresaPuntoVentaVendedorDemo: string = Entorno.LogoPuntoVentaVendedorDemo;
  ResumenPagosPuntoVentaPanaderiaPromesaDeDios: any = null;
  ResumenPagosPuntoVentaVendedorDemo: any = null;
  AnioSeleccionadoPuntoVentaPanaderiaPromesaDeDios = new Date().getFullYear();
  AnioSeleccionadoPuntoVentaVendedorDemo = new Date().getFullYear();
  PaginaPuntoVentaPanaderiaPromesaDeDios: number = 0;
  PaginaPuntoVentaVendedorDemo: number = 0;
  InformacionBdPuntoVentaPanaderiaPromesaDeDios: any = null;
  InformacionBdPuntoVentaVendedorDemo: any = null;
  // ********************** P.R.O.P.I.O.S *****************************
  //QUALITYASSURANCE PROSYTEM
  NombreEmpresaQualityAssuranceProSystem: string = Entorno.NombreEmpresaQualityAssuranceProSystem;
  LogoEmpresaQualityAssuranceProSystem: string = Entorno.LogoQualityAssuranceProSystem;
  ResumenPagosQualityAssuranceProSystem: any = null;
  AnioSeleccionadoQualityAssuranceProSystem = new Date().getFullYear();
  PaginaQualityAssuranceProSystem: number = 0;
  InformacionBdQualityAssuranceProSystem: any = null;
  // ********************** D.E.M.O *********************************** 
  //VENDEDOR
  NombreEmpresaVendedor: string = Entorno.NombreEmpresaVendedor;
  LogoEmpresaVendedor: string = Entorno.LogoVendedor;
  ResumenPagosVendedor: any = null;
  AnioSeleccionadoVendedor = new Date().getFullYear();
  PaginaVendedor: number = 0;
  InformacionBdVendedor: any = null;

  //SASTRERIA DEMO OFICIAL
  NombreEmpresaSastreriaDemoOficial: string = Entorno.NombreEmpresaSastreriaDemoOficial;
  LogoEmpresaSastreriaDemoOficial: string = Entorno.LogoSastreriaDemoOficial;
  ResumenPagosSastreriaDemoOficial: any = null;
  AnioSeleccionadoSastreriaDemoOficial = new Date().getFullYear();
  PaginaSastreriaDemoOficial: number = 0;
  InformacionBdSastreriaDemoOficial: any = null;

  // Estados de visores individuales
  VisorConstructoraMorgan = false;
  VisorVendedor = false;
  VisorAjachelTravelAgency = false;
  VisorCevicheriaCastillo = false;
  VisorRestauranteElBistro = false;
  VisorSastreriaConfeccionesCreateli = false;
  VisorSastreriaAbarroteriaElAmanecer = false;
  VisorSastreriaFerreteriaLaBendicionOficial = false;
  VisorSastreriaMototienda = false;
  VisorSastreriaTallerAutomotrizDeLeon = false;
  VisorSastreriaFerreteriaElMismoPrecio = false;
  VisorAgenda = false;
  VisorPuntoVentaPanaderiaPromesaDeDios = false;
  VisorPuntoVentaVendedorDemo = false;
  VisorQualityAssuranceProSystem = false;
  VisorSastreriaDemoOficial = false;

  // Switch maestro
  VisorMaestro = false;

  constructor(private router: Router,
    private PagoServicioConstructoraMorgan: PagoServicioConstructoraMorgan,
    private PagoServicioVendedor: PagoServicioVendedor,
    private PagoServicioAjachelTravelAgency: PagoServicioAjachelTravelAgency,
    private PagoServicioCevicheriaCastillo: PagoServicioCevicheriaCastillo,
    private PagoServicioRestauranteElBistro: PagoServicioRestauranteElBistro,
    private PagoServicioSastreriaConfeccionesCreateli: PagoServicioSastreriaConfeccionesCreateli,
    private PagoServicioSastreriaAbarroteriaElAmanecer: PagoServicioSastreriaAbarroteriaElAmanecer,
    private PagoServicioSastreriaFerreteriaLaBendicionOficial: PagoServicioSastreriaFerreteriaLaBendicionOficial,
    private PagoServicioSastreriaMototienda: PagoServicioSastreriaMototienda,
    private PagoServicioSastreriaTallerAutomotrizDeLeon: PagoServicioSastreriaTallerAutomotrizDeLeon,
    private PagoServicioSastreriaFerreteriaElMismoPrecio: PagoServicioSastreriaFerreteriaElMismoPrecio,
    private PagoServicioAgenda: PagoServicioAgenda,
    private PagoServicioPuntoVentaPanaderiaPromesaDeDios: PagoServicioPuntoVentaPanaderiaPromesaDeDios,
    private PagoServicioPuntoVentaVendedorDemo: PagoServicioPuntoVentaVendedorDemo,
    private PagoServicioQualityAssuranceProSystem: PagoServicioQualityAssuranceProSystem,
    private PagoServicioSastreriaDemoOficial: PagoServicioSastreriaDemoOficial,

    private InformacionBd_ServicioVendedor: InformacionBd_ServicioVendedor,
    private InformacionBd_ServicioConstructoraMorgan: InformacionBd_ServicioConstructoraMorgan,
    private InformacionBd_ServicioAjachelTravelAgency: InformacionBd_ServicioAjachelTravelAgency,
    private InformacionBd_ServicioCevicheriaCastillo: InformacionBd_ServicioCevicheriaCastillo,
    private InformacionBd_ServicioRestauranteElBistro: InformacionBd_ServicioRestauranteElBistro,
    private InformacionBd_ServicioSastreriaConfeccionesCreateli: InformacionBd_ServicioSastreriaConfeccionesCreateli,
    private InformacionBd_ServicioSastreriaAbarroteriaElAmanecer: InformacionBd_ServicioSastreriaAbarroteriaElAmanecer,
    private InformacionBd_ServicioSastreriaFerreteriaLaBendicionOficial: InformacionBd_ServicioSastreriaFerreteriaLaBendicionOficial,
    private InformacionBd_ServicioSastreriaMototienda: InformacionBd_ServicioSastreriaMototienda,
    private InformacionBd_ServicioSastreriaTallerAutomotrizDeLeon: InformacionBd_ServicioSastreriaTallerAutomotrizDeLeon,
    private InformacionBd_ServicioSastreriaFerreteriaElMismoPrecio: InformacionBd_ServicioSastreriaFerreteriaElMismoPrecio,
    private InformacionBd_ServicioAgenda: InformacionBd_ServicioAgenda,
    private InformacionBd_ServicioPuntoVentaPanaderiaPromesaDeDios: InformacionBd_ServicioPuntoVentaPanaderiaPromesaDeDios,
    private InformacionBd_ServicioPuntoVentaVendedorDemo: InformacionBd_ServicioPuntoVentaVendedorDemo,
    private InformacionBd_ServicioQualityAssuranceProSystem: InformacionBd_ServicioQualityAssuranceProSystem,
    private InformacionBd_ServicioSastreriaDemoOficial: InformacionBd_ServicioSastreriaDemoOficial,
    private Alerta: AlertaServicio
  ) { }
  ngOnInit() {
    this.CargarResumenPagosConstructoraMorgan(this.AnioSeleccionadoConstructoraMorgan);
    this.CargarResumenPagosVendedor(this.AnioSeleccionadoVendedor);
    // this.CargarResumenPagosAjachelTravelAgency(this.AnioSeleccionadoAjachelTravelAgency);
    this.CargarResumenPagosCevicheriaCastillo(this.AnioSeleccionadoCevicheriaCastillo);
    // this.CargarResumenPagosRestauranteElBistro(this.AnioSeleccionadoRestauranteElBistro);
    this.CargarResumenPagosSastreriaConfeccionesCreateli(this.AnioSeleccionadoSastreriaConfeccionesCreateli);
    this.CargarResumenPagosSastreriaAbarroteriaElAmanecer(this.AnioSeleccionadoSastreriaAbarroteriaElAmanecer);
    this.CargarResumenPagosSastreriaFerreteriaLaBendicionOficial(this.AnioSeleccionadoSastreriaFerreteriaLaBendicionOficial);
    this.CargarResumenPagosSastreriaMototienda(this.AnioSeleccionadoSastreriaMototienda);
    this.CargarResumenPagosSastreriaTallerAutomotrizDeLeon(this.AnioSeleccionadoSastreriaTallerAutomotrizDeLeon);
    this.CargarResumenPagosSastreriaFerreteriaElMismoPrecio(this.AnioSeleccionadoSastreriaFerreteriaElMismoPrecio);
    this.CargarResumenPagosAgenda(this.AnioSeleccionadoAgenda);
    this.CargarResumenPagosPuntoVentaPanaderiaPromesaDeDios(this.AnioSeleccionadoPuntoVentaPanaderiaPromesaDeDios);
    this.CargarResumenPagosPuntoVentaVendedorDemo(this.AnioSeleccionadoPuntoVentaVendedorDemo);
    this.CargarResumenPagosQualityAssuranceProSystem(this.AnioSeleccionadoQualityAssuranceProSystem);
    this.CargarResumenPagosSastreriaDemoOficial(this.AnioSeleccionadoSastreriaDemoOficial);

    this.CargarInformacionBdConstructoraMorgan();
    this.CargarInformacionBdVendedor();
    // this.CargarInformacionBdAjachelTravelAgency();
    this.CargarInformacionBdCevicheriaCastillo();
    // this.CargarInformacionBdRestauranteElBistro();
    this.CargarInformacionBdSastreriaConfeccionesCreateli();
    this.CargarInformacionBdSastreriaAbarroteriaElAmanecer();
    this.CargarInformacionBdSastreriaFerreteriaLaBendicionOficial();
    this.CargarInformacionBdSastreriaMototienda();
    this.CargarInformacionBdSastreriaTallerAutomotrizDeLeon();
    this.CargarInformacionBdSastreriaFerreteriaElMismoPrecio();
    this.CargarInformacionBdAgenda();
    this.CargarInformacionBdPuntoVentaPanaderiaPromesaDeDios();
    this.CargarInformacionBdPuntoVentaVendedorDemo();
    this.CargarInformacionBdQualityAssuranceProSystem();
    this.CargarInformacionBdSastreriaDemoOficial();
  }


  AbrirLogin(Empresa: string) {
    this.router.navigate(['/login'], {
      queryParams: { Empresa }
    }).then(navegado => {
      if (navegado) {
      } else {
        console.error('Error: No se pudo navegar hacia /login');
      }
    });
  }
  CambiarTodosLosVisores() {
    this.VisorConstructoraMorgan =
      this.VisorAjachelTravelAgency =
      this.VisorCevicheriaCastillo =
      this.VisorRestauranteElBistro =
      this.VisorSastreriaConfeccionesCreateli =
      this.VisorSastreriaAbarroteriaElAmanecer =
      this.VisorSastreriaFerreteriaLaBendicionOficial =
      this.VisorSastreriaMototienda =
      this.VisorSastreriaTallerAutomotrizDeLeon =
      this.VisorSastreriaFerreteriaElMismoPrecio =
      this.VisorAgenda =
      this.VisorPuntoVentaPanaderiaPromesaDeDios =
      this.VisorPuntoVentaVendedorDemo =
      this.VisorQualityAssuranceProSystem =
      this.VisorVendedor =
      this.VisorSastreriaDemoOficial =
      this.VisorMaestro;
  }
  // ********************** C.A.R.R.I.T.O--W.E.B **********************
  //CONSTRUCTORA MORGAN
  CargarResumenPagosConstructoraMorgan(anio: number) {
    this.PagoServicioConstructoraMorgan.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosConstructoraMorgan = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdConstructoraMorgan() {
    this.InformacionBd_ServicioConstructoraMorgan.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdConstructoraMorgan = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }

  //AJACHEL TRAVEL AGENCY
  CargarResumenPagosAjachelTravelAgency(anio: number) {
    this.PagoServicioAjachelTravelAgency.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosAjachelTravelAgency = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdAjachelTravelAgency() {
    this.InformacionBd_ServicioAjachelTravelAgency.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdAjachelTravelAgency = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }

  //CEVICHERIA CASTILLO
  CargarResumenPagosCevicheriaCastillo(anio: number) {
    this.PagoServicioCevicheriaCastillo.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosCevicheriaCastillo = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdCevicheriaCastillo() {
    this.InformacionBd_ServicioCevicheriaCastillo.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdCevicheriaCastillo = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //RESTAURANTE EL BISTRO
  CargarResumenPagosRestauranteElBistro(anio: number) {
    this.PagoServicioRestauranteElBistro.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosRestauranteElBistro = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdRestauranteElBistro() {
    this.InformacionBd_ServicioRestauranteElBistro.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdRestauranteElBistro = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  // ********************** S.A.S.T.R.E.R.I.A.S ***********************
  //SASTRERIA CONFECCIONES CREATELI
  CargarResumenPagosSastreriaConfeccionesCreateli(anio: number) {
    this.PagoServicioSastreriaConfeccionesCreateli.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaConfeccionesCreateli = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaConfeccionesCreateli() {
    this.InformacionBd_ServicioSastreriaConfeccionesCreateli.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaConfeccionesCreateli = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //SASTRERIA ABARROTERIA EL AMANECER
  CargarResumenPagosSastreriaAbarroteriaElAmanecer(anio: number) {
    this.PagoServicioSastreriaAbarroteriaElAmanecer.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaAbarroteriaElAmanecer = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaAbarroteriaElAmanecer() {
    this.InformacionBd_ServicioSastreriaAbarroteriaElAmanecer.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaAbarroteriaElAmanecer = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //SASTRERIA FERRETERIA LA BENDICION OFICIAL
  CargarResumenPagosSastreriaFerreteriaLaBendicionOficial(anio: number) {
    this.PagoServicioSastreriaFerreteriaLaBendicionOficial.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaFerreteriaLaBendicionOficial = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaFerreteriaLaBendicionOficial() {
    this.InformacionBd_ServicioSastreriaFerreteriaLaBendicionOficial.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaFerreteriaLaBendicionOficial = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //SASTRERIA MOTOTIENDA
  CargarResumenPagosSastreriaMototienda(anio: number) {
    this.PagoServicioSastreriaMototienda.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaMototienda = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaMototienda() {
    this.InformacionBd_ServicioSastreriaMototienda.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaMototienda = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }

  //SASTRERIA TALLER AUTOMOTRIZ DE LEON
  CargarResumenPagosSastreriaTallerAutomotrizDeLeon(anio: number) {
    this.PagoServicioSastreriaTallerAutomotrizDeLeon.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaTallerAutomotrizDeLeon = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaTallerAutomotrizDeLeon() {
    this.InformacionBd_ServicioSastreriaTallerAutomotrizDeLeon.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaTallerAutomotrizDeLeon = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //SASTRERIA FERRETERIA EL MISMO PRECIO
  CargarResumenPagosSastreriaFerreteriaElMismoPrecio(anio: number) {
    this.PagoServicioSastreriaFerreteriaElMismoPrecio.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaFerreteriaElMismoPrecio = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaFerreteriaElMismoPrecio() {
    this.InformacionBd_ServicioSastreriaFerreteriaElMismoPrecio.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaFerreteriaElMismoPrecio = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }

  // ********************** A.G.E.N.D.A ******************************* 
  //AGENDA
  CargarResumenPagosAgenda(anio: number) {
    this.PagoServicioAgenda.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosAgenda = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdAgenda() {
    this.InformacionBd_ServicioAgenda.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdAgenda = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  // ********************** P.U.N.T.O.V.E.N.T.A ***********************
  //PUNTO VENTA PANADERIA PROMESA DE DIOS
  CargarResumenPagosPuntoVentaPanaderiaPromesaDeDios(anio: number) {
    this.PagoServicioPuntoVentaPanaderiaPromesaDeDios.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosPuntoVentaPanaderiaPromesaDeDios = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarResumenPagosPuntoVentaVendedorDemo(anio: number) {
    this.PagoServicioPuntoVentaVendedorDemo.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosPuntoVentaVendedorDemo = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdPuntoVentaPanaderiaPromesaDeDios() {
    this.InformacionBd_ServicioPuntoVentaPanaderiaPromesaDeDios.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdPuntoVentaPanaderiaPromesaDeDios = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdPuntoVentaVendedorDemo() {
    this.InformacionBd_ServicioPuntoVentaVendedorDemo.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdPuntoVentaVendedorDemo = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  // ********************** P.R.O.P.I.O.S *********************************** 
  //QUALITYASSURANCE PROSYTEM
  CargarResumenPagosQualityAssuranceProSystem(anio: number) {
    this.PagoServicioQualityAssuranceProSystem.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosQualityAssuranceProSystem = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdQualityAssuranceProSystem() {
    this.InformacionBd_ServicioQualityAssuranceProSystem.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdQualityAssuranceProSystem = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  // ********************** D.E.M.O *********************************** 
  //VENDEDOR
  CargarResumenPagosVendedor(anio: number) {
    this.PagoServicioVendedor.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosVendedor = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdVendedor() {
    this.InformacionBd_ServicioVendedor.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdVendedor = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  //SASTRERIA DEMO OFICIAL
  CargarResumenPagosSastreriaDemoOficial(anio: number) {
    this.PagoServicioSastreriaDemoOficial.ObtenerResumenGeneralPagos(anio).subscribe({
      next: (Respuesta) => {
        this.ResumenPagosSastreriaDemoOficial = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
  CargarInformacionBdSastreriaDemoOficial() {
    this.InformacionBd_ServicioSastreriaDemoOficial.ObtenerBd().subscribe({
      next: (Respuesta) => {
        this.InformacionBdSastreriaDemoOficial = Respuesta.data;
      },
      error: (error) => {
        this.Spinner = false;
        const tipo = error?.error?.tipo;
        const mensaje =
          error?.error?.error?.message ||
          error?.error?.message ||
          'Ocurrió un error inesperado.';
        if (tipo === 'Alerta') {
          this.Alerta.MostrarAlerta(mensaje);
        } else {
          this.Alerta.MostrarError({ error: { message: mensaje } });
        }
      }
    });
  }
}
