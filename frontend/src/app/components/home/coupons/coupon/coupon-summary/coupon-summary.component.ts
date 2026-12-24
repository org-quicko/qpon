import { Component, computed, inject, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CouponStore } from '../store/coupon.store';
import { OrganizationStore } from '../../../../../store/organization.store';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { CurrencyPipe } from '@angular/common';
import { onChangeStatusSuccess } from '../coupon-tab/campaigns/store/campaigns.store';

@Component({
  selector: 'app-coupon-summary',
  imports: [MatCardModule, NgxSkeletonLoaderModule, CurrencyPipe],
  templateUrl: './coupon-summary.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './coupon-summary.component.css',
})
export class CouponSummaryComponent implements OnInit {
  @Input() couponId!: string;
  @Input() organizationId!: string;

  couponStore = inject(CouponStore);
  oraganizationStore = inject(OrganizationStore);

  isLoading = this.couponStore.couponStatistics.isLoading;
  // A new coupon has no summary until the API refreshes its views. The table is
  // empty until then, and reading a row from it would throw.
  couponSummary = computed(() => {
    const table = this.couponStore.couponStatistics.data();
    return table?.getRows().length ? table.getRow(0) : null;
  });
  coupon = this.couponStore.coupon.data;
  organization = this.oraganizationStore.organizaiton;
  ngOnInit(): void {
    this.couponStore.fetchCouponSummary({
      organizationId: this.organizationId,
      couponId: this.couponId,
    });

    onChangeStatusSuccess.subscribe((res) => {
      this.couponStore.fetchCouponSummary({
        organizationId: this.organizationId,
        couponId: this.couponId,
      });
    })
  }
}
