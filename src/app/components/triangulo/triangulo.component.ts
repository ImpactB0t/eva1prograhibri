import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno'; 

@Component({
  selector: 'app-triangulo',
  standalone: true,
  imports: [FormsModule, CommonModule, IonicModule],
  templateUrl: './triangulo.component.html',
})
export class TrianguloComponent {
  lado1 = 0;
  lado2 = 0;
  lado3 = 0;
  resultado: number | null = null;

  calcular() {
    const t = new TrianguloEscaleno(this.lado1, this.lado2, this.lado3);
    this.resultado = t.calcularPerimetro();
  }
}