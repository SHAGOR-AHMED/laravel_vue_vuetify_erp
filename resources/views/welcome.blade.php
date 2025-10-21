<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Laravel Vuetify</title>
        <!-- Styles -->
		<link rel="stylesheet" href="{{ mix('css/app.css') }}">
		<link rel="stylesheet" href="{{ mix('css/admin/app.css') }}">
    </head>
    <body>
        <div id="app">
			<index-component authuser="{{ Auth::user() }}"></index-component>
        </div>
		<script src="{{ mix('js/admin/app.js') }}"></script>
    </body>
</html>
