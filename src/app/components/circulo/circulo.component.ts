import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../models/circulo'; 

@Component({
  selector: 'app-circulo',
  standalone: true,
  imports: [FormsModule, CommonModule, IonicModule], 
  templateUrl: './circulo.component.html',
})
export class CirculoComponent {
  radio: number = 0;
  resultado: number | null = null;

  calcular() {
    const c = new Circulo(this.radio);
    this.resultado = c.calcularPerimetro();
  }
}