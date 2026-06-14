import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PaymentRequest {
  cli: string;
  amount: number;
  paymentDate?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Payment {
  private bankApiUrl = 'http://localhost:8083/api/bank';

  constructor(private http: HttpClient) { }

  // Ajouter un paiement
  addPayment(payment: PaymentRequest): Observable<any> {
    return this.http.post(`${this.bankApiUrl}/add-payment`, payment);
  }
}