<script>
    import { fetchGet, fetchPost } from "../util/fetch.js";
    import { user } from "../stores/usersStores.js";
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";

    let emailSignUp = "";
    let passwordSignUp = "";



    async function signUp() {
        let userSignUp = {
            "email": emailSignUp,
            "password": passwordSignUp 
        }
        const result = await fetchPost("/sign-up", userSignUp);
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

<h1>Sign up</h1>

<div id="signup-box">
    <h3>Sign up</h3>
    <label for="email-signup">Email</label>
    <input type="text" id="email-signup" name="email-signup" bind:value={emailSignUp}>
    <label for="password-signup">Password</label>
    <input type="password" id="password-signup" name="password-signup" bind:value={passwordSignUp}>
    <button onclick={signUp}>Sign up</button>
</div>