<template>
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-12">
                <div class="card">
                    <div class="card-header">Please Log In here</div>
                    <div class="card-body">
                        <form  action="post" method="post" @submit.prevent="login_attempt()">		
                            <div class="form-group">
                                <label for="username" class="col-sm-3 hidden-md control-label">Username</label>
                                <div class="col-sm-9">
                                    <input type="email" class="form-control" name="email" placeholder="Enter Email" v-model="form.email">
                                    <div class="text-danger" v-if="form.errors.has('email')" v-html="form.errors.get('email')"></div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="password" class="col-sm-3 hidden-md control-label">Password</label>
                                <div class="col-sm-9">
                                    <input type="password" class="form-control" name="password" placeholder="******" v-model="form.password">
                                    <div class="text-danger" v-if="form.errors.has('password')" v-html="form.errors.get('password')"></div>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <div class="col-sm-offset-3 col-sm-8">
                                <button type="submit" class="btn btn-success" name="login">Sign in</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
// vform
import Form from "vform";
export default {
    name: 'Login',
    data: function(){
        return {
            form: new Form({
                email: '',
                password: '',
            })
        }
    },

    methods: {
        login_attempt: function(){
            this.form.post('/login-check')
            .then(response =>{
                if(response.data.success == true){
                    window.location.href = "/admin/dashboard"
                }else{
                    alert('Invalid Username or Password');
                    window.location.href = "/"
                }
            })
        },
    }

}
</script>