import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ CommonModule, RouterLink ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  product: any;

  products = [
    {id: 0, name: "Template", price: 0, type: "type", brand: "brand"},

    {id: 1, name: "Cyma CM030S Black Glock 18c", price: 5550, type: "Electric Pistol", brand: "Cyma"},
    {id: 2, name: "EC 2104 5.1K High Capa", price: 5450, type: "Gas Blowback Pistol", brand: "East Crane / EC"},
    {id: 3, name: "Double Belle 303-1 Viper Black", price: 6650, type: "Gas Blowback Pistol", brand: "Double Belle"},
    {id: 4, name: "WE Glock 26 Gen 4 Black", price: 6650, type: "Gas Blowback Pistol", brand: "WE Airsoft"},
    {id: 5, name: "WE Glock 18c Gen 4 Two Tone", price: 7050, type: "Gas Blowback Pistol", brand: "WE Airsoft"},

    {id: 6, name: "EC 302-1 M4 CQB Black", price: 12350, type: "Automatic Electric Rifle", brand: "East Crane / EC"},
    {id: 7, name: "EC 603 WB SE M4 AEG Rifle", price: 15650, type: "Automatic Electric Rifle", brand: "East Crane / EC"},
    {id: 8, name: "Lancer LT-30 Tactical Enforcer Black", price: 11650, type: "Automatic Electric Rifle", brand: "Lancer Tactical"},
    {id: 9, name: "Double Belle 036 M4A1", price: 9350, type: "Automatic Electric Rifle", brand: "Double Belle"},
    {id: 10, name: "Double Belle 074 M4 Compact CQB Black", price: 8650, type: "Automatic Electric Rifle", brand: "Double Belle"},
    {id: 11, name: "Golden Eagle 6809 AK47 RAS Tactical", price: 7650, type: "Automatic Electric Rifle", brand: "Golden Eagle"},
    {id: 12, name: "EC 620 Black M4", price: 13950, type: "Automatic Electric Rifle", brand: "East Crane / EC"},
    {id: 13, name: "Golden Eagle F6606 SR-16", price: 10650, type: "Automatic Electric Rifle", brand: "Golden Eagle"},
    {id: 14, name: "Lancer LT-53 AK47 RIS Tactical", price: 12650, type: "Automatic Electric Rifle", brand: "Lancer Tactical"},
    {id: 15, name: "Golden Eagle 6857 MP5SD2", price: 8950, type: "Automatic Electric Rifle", brand: "Golden Eagle"},

    {id: 16, name: "BOLT B4 MK12", price: 18650, type: "Electric Blowblack Rifle", brand: "BOLT"},
    {id: 17, name: "WE HK416 GBB Black", price: 18150, type: "Gas Blowback Rifle", brand: "WE Airsoft"},
    {id: 18, name: "WE SCAR-L Short GBB Black", price: 16150, type: "Gas Blowback Rifle", brand: "WE Airsoft"},
    {id: 19, name: "WE SCARL-L Short GBB Tan", price: 16150, type: "Gas Blowback Rifle", brand: "WE Airsoft"},
    {id: 20, name: "WE R5C SPR M4 GBB Rifle", price: 19650, type: "Gas Blowback Rifle", brand: "WE Airsoft"},

    {id: 21, name: "Cyma CM057A Dragunov Sniper", price: 12650, type: "Electric Rifle", brand: "Cyma"},
    {id: 22, name: "Cyma CM702 VSR 10 Sniper", price: 7650, type: "Spring Bolt Action Rifle", brand: "Cyma"},
    {id: 23, name: "Cyma CM703 L96 Hi Power", price: 8950, type: "Spring Bolt Action Rifle", brand: "Cyma"},
    {id: 24, name: "Lancer LT-M40 A3B Sniper", price: 8650, type: "Spring Bolt Action Rifle", brand: "Lancer Tactical"},
    {id: 25, name: "Double Belle VSR 10 Multicam Sniper", price: 9650, type: "Spring Bolt Action Rifle", brand: "Double Belle"},

    {id: 26, name: "EYEPRO Eye Protection Goggles", price: 6000, type: "Eye Protection", brand: "EYEPRO"},
    {id: 27, name: "JeR .23g Airsoft BBs", price: 600, type: "Airsoft BBs", brand: "JeR"},
    {id: 28, name: "JeR .25g Airsoft BBs", price: 600, type: "Airsoft BBs", brand: "JeR"},
    {id: 29, name: "Puffdino Green Gas Canister", price: 700, type: "Green Gas", brand: "Puffdino"},
    {id: 30, name: "Puffdino Silicone Lubricant", price: 500, type: "Parts Lubricant", brand: "Puffdino"},

  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
  }
}
