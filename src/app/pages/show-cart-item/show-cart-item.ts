import { Component, computed, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CartItem } from '../../models/cart';
import { QtySelector } from './../../components/qty-selector/qty-selector';
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  selector: 'app-show-cart-item',
  imports: [QtySelector, MatIconButton, MatIcon],
  template: `
    <div class="grid grid-cols-3 grid-cols-[3fr_1fr_1fr]">
      <div class="flex items-center gap-4">
        <img
          [src]="item().product.imageUrl"
          [alt]="item().product.name"
          class="h-24 w-24 rounded-lg object-cover"
        />
        <div>
          <div class="text-gray-900 font-semibold text-lg">{{ item().product.name }}</div>
          <div class="text-gray-900 text-lg">\${{ item().product.price }}</div>
        </div>
      </div>

      <app-qty-selector
        [quantity]="item().quantity"
        (qtyUpdated)="
          store.setItemQuantity({
            productId: item().product.id,
            quantity: $event,
          })
        "
      />

      <div class="flex flex-col items-end">
        <div class="text-right font-semibold text-lg">{{ total() }}</div>
        <div class="flex -me-3">
          <button matIconButton (click)="store.moveToWishlist(item().product)">
            <mat-icon>favorite_border</mat-icon>
          </button>
          <button matIconButton class="danger" (click)="store.removeFromCart(item().product)">
            <mat-icon>delete</mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ShowCartItem {
  store = inject(EcommerceStore);

  item = input.required<CartItem>();

  total = computed(() => (this.item().quantity * this.item().product.price).toFixed(2));
}
