<script>
import Files from "./components/Files/SubmitFiles.svelte";
  import { fetchGet } from "./util/fetch.js";
    import { user } from "./stores/usersStores.js";
    import { onMount } from "svelte";
    import { navigate, Router, Route, Link } from "svelte-routing";
    import OnlyLoggedInUsersAllowedHere from "./pages/OnlyLoggedInUsersAllowedHere.svelte";
    import LogInPage from "./pages/LogInPage.svelte";
    import SignUpPage from "./pages/SignUpPage.svelte";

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

    async function getUser() {
        const currentUser = await fetchGet("/user");
        return currentUser.data;
    }
</script>

<Files />

<Router>
{#if !$user}
<nav> 
    <button><Link to="/SignUpPage">Sign Up</Link></button>
    <button><Link to="/LogInPage">Log In</Link></button>
</nav>
{/if}
 <div>
    <Route path="/LogInPage"><LogInPage /></Route>
    <Route path="/SignUpPage"><SignUpPage /></Route>
    <Route path="/OnlyLoggedInUsersAllowedHere"><OnlyLoggedInUsersAllowedHere /></Route>
  </div>
</Router>