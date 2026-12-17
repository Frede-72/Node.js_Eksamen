<script>
    import { fetchGet, fetchPost } from "../util/fetch.js";
    import { user } from "../stores/usersStores.js";
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";
    import toast, {Toaster} from 'svelte-french-toast'

	function sayHelloToUser() {
		toast.success(`Hello, ${$user}`)
	}


    async function logOut() {
        const result = await fetchPost("/log-out",);
        $user = null;
    }

    async function getUser() {
        const currentUser = await fetchGet("/user");
        $user = currentUser.data;
        return currentUser.data;
    }

    onMount(async () => {
        if(await getUser()){
            navigate("/OnlyLoggedInUsersAllowedHere", {replace: true});
        } else navigate("/", {replace: true});
    });

    $effect(() => {
        if($user){
            navigate("/OnlyLoggedInUsersAllowedHere", {replace: true});
        } else navigate("/", {replace: true});
	});

</script>

<h1>You are logged in</h1>

<button onclick={logOut}>Log Out</button>
<Toaster />
<button type="button" onclick={sayHelloToUser}>Hello</button>