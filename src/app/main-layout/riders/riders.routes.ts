import { Routes } from '@angular/router';
import { CreateRider } from './create-rider/create-rider';
import { RiderDetails } from './rider-details/rider-details';
import { RidersList } from './riders-list/riders-list';

export default [
  {
    path: '',
    loadComponent: () => import('./riders').then((c) => c.Riders),
    children: [
      {
        path: 'rider-details',
        component: RiderDetails,
      },
      {
        path: 'create-rider',
        component: CreateRider,
      },

      {
        path: 'riders-list',
        component: RidersList,
      },
    ],
  },
] as Routes;
