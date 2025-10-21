require('./bootstrap');

window.Vue = require('vue').default;

// Router
import router from './components/admin/js/routes'

// Vuex File
import store from './components/admin/js/store'

// Vuetify
import Vuetify from 'vuetify'
Vue.use(Vuetify)

// VueProgressBar
import VueProgressBar from 'vue-progressbar';

import common from './components/admin/js/common/mixin';
Vue.mixin(common);

Vue.use(VueProgressBar, {
    color: '#66FE5E',
    failedColor: 'red',
    thickness: '3px',
});

// sweetalert2
import Swal from 'sweetalert2';
const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
})
window.Swal = Swal;
window.Toast = Toast;

//vue-moment
Vue.use(require('vue-moment'));

// pagination
Vue.component('pagination', require('laravel-vue-pagination'));

// tbl data not available
Vue.component('data-not-available', require('./components/admin/pages/common/data_not_available.vue').default);
// tbl data loader
Vue.component('tbl-data-loader', require('./components/admin/pages/common/tbl_loader.vue').default);
//admin index component
Vue.component('index-component', require('./components/admin/index.vue').default);
//login component
Vue.component('login-component', require('./components/Login.vue').default);



const app = new Vue({
    router,
    store,
    vuetify: new Vuetify(),
	
}).$mount('#app')
