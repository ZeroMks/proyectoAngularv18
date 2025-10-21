import { Component, signal } from '@angular/core'; // Importa signal
import { RouterOutlet } from '@angular/router';
import { EstadoService } from './estado.service'; // Tu servicio actual
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para vincular el input
import { PesadoComponentComponent } from './pesado-component/pesado-component.component'; // Añade esto

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule, // Asegúrate que esté importado
    PesadoComponentComponent // Añade el componente diferido
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proyectov18';
  // Signal para el input del nuevo item
  newItemName = signal<string>('');

  constructor(public state: EstadoService) {} // Inyectas tu servicio

  // Método para añadir desde el input y luego limpiar
  addItem(): void {
    const nameToAdd = this.newItemName().trim();
    if (nameToAdd) {
      this.state.add(nameToAdd); // Llama al método add de tu servicio
      this.newItemName.set(''); // Limpia la signal (y el input)
    }
  }

  // Método para manejar el input del filtro directamente
  onFilterChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.state.setFilter(inputElement.value); // Llama al método setFilter de tu servicio
  }

  // Método para manejar el input de añadir item directamente
  onNewItemNameChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.newItemName.set(inputElement.value);
  }
}