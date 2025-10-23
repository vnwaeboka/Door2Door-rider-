import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './profile/profile';
import { Riders } from './riders/riders';
import { CreateRider } from './riders/create-rider/create-rider';
import { RiderDetails } from './riders/rider-details/rider-details';

export default [
  {
    path: '',
    loadComponent: () => import('./main-layout').then((c) => c.MainLayout),
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'profile',
        component: Profile,
      },

      {
        path: 'riders',
        children: [
          {
            path: '',
            component: Riders,
          },
          {
            path: 'create-rider',
            component: CreateRider,
          },

          {
            path: 'rider-details',
            component: RiderDetails,
          },
        ],
      },
    ],
  },
] as Routes;
