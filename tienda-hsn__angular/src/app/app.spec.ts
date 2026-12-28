import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { ServAPINode } from './servicios/serv-apinode';
import { StorageGlobal } from './servicios/storage-global';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: ServAPINode, useValue: { GetCategorias: () => of({ codigo: 0, datos: { categorias: [] } }) } },
        { provide: StorageGlobal, useValue: { GetDatosCliente: () => signal(null), GetCarrito: () => signal({ itemsPedido: [] }) } }
      ]
    }).compileComponents();
  });

  it('creates the root component', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });
});
