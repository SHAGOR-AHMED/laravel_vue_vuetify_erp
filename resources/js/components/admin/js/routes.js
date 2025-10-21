import Vue from 'vue';
import VueRouter from 'vue-router';
Vue.use(VueRouter);

import Dashboard from '../pages/dashboard.vue'
import UserIndex from '../pages/user/index.vue'
import EmployeeIndex from '../pages/employee/index.vue'

const router = new VueRouter({
  mode: 'history',
  routes: [
      {
          path: '/admin/dashboard',
          component: Dashboard,
          name: 'Dashboard',
          meta:{
            title: 'Admin Dashboard',
          },
      },

      {
          path: '/admin/user',
          component: UserIndex,
          name: 'UserIndex',
          meta:{
            title: 'User Dashboard',
          },
      },

      {
        path: '/admin/employee',
        component: EmployeeIndex,
        name: 'EmployeeIndex',
        meta:{
          title: 'Employee Dashboard',
        },
    },
  ]

});

// Run brfore every route request
router.beforeEach( (to, from, next) => {
  // console.log(to, to.meta);

  let appName = 'My Project - ';
  let title = to.meta && to.meta.title ? to.meta.title : '';
  // set current title
  document.title =`${ appName } ${ title }`;

  next();
});

export default router;