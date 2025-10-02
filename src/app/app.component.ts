import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'memorama';
  letras: string[] = ['A','B','C','D','E','G','H','I','A','B','C','D','E','G','H','I'];
  memorama: string[] = [];
  cartasReveladas: boolean[] = [];
  count = 0;
  constructor(){};

  ngOnInit(): void {
    while (this.letras.length != 0) {
        this.memorama.push(this.ordena_letras());
        this.count = this.count + 1;
    }
    this.cartasReveladas = new Array(this.memorama.length).fill(false);
    console.log(this.memorama);
  }

  ordena_letras(){

    let numero_letras = this.letras.length;
    const indiceAleatorio = Math.floor(Math.random() * numero_letras);
    const elementoAleatorio = this.letras[indiceAleatorio]; 
    this.letras.splice(indiceAleatorio,1);

    return elementoAleatorio;
  }

  revelar(index: number): void{
    this.cartasReveladas[index] = !this.cartasReveladas[index];
    console.log('Carta revelada en posición:', index, 'Valor:', this.memorama[index]);
  }

}


