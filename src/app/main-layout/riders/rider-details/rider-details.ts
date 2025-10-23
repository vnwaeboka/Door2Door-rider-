import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Popup } from '../../../component/popup/popup';
import { ImagePop } from '../../../image-pop/image-pop';

@Component({
  selector: 'app-rider-details',
  imports: [Popup, ImagePop],
  templateUrl: './rider-details.html',
  styleUrl: './rider-details.scss',
})
export class RiderDetails {}
