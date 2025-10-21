const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .vue()
    .sass('resources/sass/app.scss', 'public/css');
	
	// *********Start Admin *********

//admin JS 
mix.js('resources/js/app.js', 'public/js/admin/app.js')
    .vue().version();
    
//admin CSS 
mix.styles([
        'resources/css/common/preloader.css',
        'resources/css/common/button-color.css',
    ], 'public/css/admin/app.css').version();

//Frontend JS 
mix.js('resources/js/components/frontend/js/app.js', 'public/js/frontend/app.js')
.vue().version();

//Frontend CSS 
mix.styles([
    'resources/css/common/preloader.css',
    'resources/css/common/button-color.css',
], 'public/css/frontend/app.css').version();
