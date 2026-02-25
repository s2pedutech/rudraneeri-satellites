import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Satellites';

  uses = [
    'Weather forecasting',
    'Television broadcasting',
    'Mobile communication',
    'GPS navigation',
    'Disaster management',
    'Scientific research'
  ];

  members = [
    'Rudra Patwardhan',
    'Owee Sonegaonkar',
    'Saket Mahajan',
    'Shubhra Chandurkar',
    'Riya Heda',
    'Drishti Sable',
    'Utkarsh Mankar'
  ];
}
