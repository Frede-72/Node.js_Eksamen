<script>
    import { fetchGet, fetchPost } from "../util/fetch.js";
    import { user } from "../stores/usersStores.js";
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";


    let emailLogIn = "";
    let passwordLogIn = "";

    async function logIn() {
        let userLogIn = {
            "email": emailLogIn,
            "password": passwordLogIn 
        }
        const result = await fetchPost("/log-in", userLogIn);
        console.log(result);
        if(result.user){
            $user = result.user;
        }
        console.log(result)
    }

    async function getUser() {
        const currentUser = await fetchGet("/user");
        $user = currentUser.data;
        return currentUser.data;
    }

    onMount(async () => {
        if(await getUser()){
            navigate("/OnlyLoggedInUsersAllowedHere", {replace: true});
        }
    });

    $effect(() => {
        if($user){
            navigate("/OnlyLoggedInUsersAllowedHere", {replace: true});
        }
	});
</script>

<h1>Log in</h1>

<div id="login-box">
    <h3>Log in</h3>
    <label for="email-login">Email</label>
    <input type="text" id="email-login" name="email-login" bind:value={emailLogIn}>
    <label for="password-login">Password</label>
    <input type="password" id="password-login" name="password-login" bind:value={passwordLogIn}>
    <button onclick={logIn}>Log in</button>
</div>