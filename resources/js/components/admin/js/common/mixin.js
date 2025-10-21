import axios from "axios";

import { mapGetters } from 'vuex'

import paginateMethods from './paginate_methods'

import crudMethods from './crud'

import imageMethods from './image_methods'

import {debounce} from './../../../../helpers'


export default {
    data() {
      return {
      
        paginate: 10,
        search: '',
        search_field: '',
        sex: '',
        sort_direction: 'desc',
        sort_field: 'id',
        currentPageNumber: null,
        // Our data object that holds the Laravel paginator data
        allData: {},
        totalValue: '',
        dataShowFrom: '',
        dataShowTo: '',

        pagination: {
            page: 1,
            total: 0,
            perPage: 0,
            pages:0,
        },

        editmode: false,
        roleDataModal: false,

        dataModal: false,
        dataModelTitle: '',
        // Loading Animation
        dataLoading: false,
        dataLodaing: false,

        imageMaxSize: '2111775',
        fileMaxSize: '5111775',

        // Tbl number of data show
        tblItemNumberShow: [5, 10, 15, 25, 50, 100],
        // v-form
        valid: false,

      }
    },

    methods: {

        //Pagination Methods
        ...paginateMethods,

        //CRUD Methods
        ...crudMethods,

        //Image Methods
        ...imageMethods,
        
    },

    watch: {

      //Excuted When make change value 
      paginate: function (value) {
          this.$Progress.start();
          this.getResults();
          this.$Progress.finish();
      },

      //Excuted When make change value 
      sex: function (value) {
        this.$Progress.start();
        this.getResults();
        this.$Progress.finish();
    },

      //Excuted When make change value 
      search: debounce(function () {
          this.$Progress.start();
          this.getResults();
          this.$Progress.finish();
      }, 500),

      //Excuted When make change value 
      search_field: function (value) {
          this.$Progress.start();
          this.getResults();
          this.$Progress.finish();
      }
       
    },

    created() {
        // window.addEventListener('resize', this.handleResize);
        // this.handleResize();

    },

    mounted() {
 
    },


    destroyed() {
        // window.removeEventListener('resize', this.handleResize);
    },

    computed : {

      // map the auth data
      ...mapGetters({
          'auth'  : 'getAuth',
      }),

    },

  }