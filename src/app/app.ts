import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Payment, PaymentRequest } from './services/payment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [Payment]
})
export class App {
  protected readonly title = signal('recouvrement-banque');
  
  paymentData: PaymentRequest = {
    cli: '',
    amount: null as any,
    paymentDate: ''
  };

  constructor(private payment: Payment) {}

  onSubmit() {
    // ✅ Formater la date : remplacer 'T' par un espace et ajouter ':00' pour les secondes
    let formattedDate = '';
    if (this.paymentData.paymentDate) {
      formattedDate = this.paymentData.paymentDate.replace('T', ' ') + ':00';
    }

    const payload = {
      cli: this.paymentData.cli,
      amount: this.paymentData.amount,
      paymentDate: formattedDate
    };

    this.payment.addPayment(payload).subscribe({
      next: (response: any) => {
        console.log('Paiement ajouté', response);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Paiement enregistré",
          showConfirmButton: false,
          timer: 1500
        });
        this.resetForm();
      },
      error: (error: any) => {
        console.error('Erreur', error);
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Erreur lors de l'enregistrement",
          showConfirmButton: false,
          timer: 1500
        });
      }
    });
  }

  resetForm() {
    this.paymentData = {
      cli: '',
      amount: null as any,
      paymentDate: ''
    };
  }
}