import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

  bannerImage: string = 'assets/images/banner.png';
  @ViewChild('menuContainer', { static: false }) menuContainer!: ElementRef;

  menuItems = [
    { title: "Sobre nosotros", image: "assets/images/nosotros.png", link: "/nosotros" },
    { title: "Maquinaria", image: "assets/images/maquinaria.png", link: "/maquinaria" },
    { title: "Servicios", image: "assets/images/servicios.png", link: "/servicios" },
    { title: "Contacto", image: "assets/images/contacto.png", link: "/contacto" },
  ];

   // Función para desplazar el menú
   scrollMenu(direction: number) {
    if (this.menuContainer) {
      const scrollAmount = 200 * direction;
      this.menuContainer.nativeElement.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }

}
