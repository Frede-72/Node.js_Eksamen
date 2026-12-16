<script>
import { BASE_URL } from "../../stores/generalStore";
import sleep from 'sleep-promise';

let files = $state();

$effect(() => {
  if(files) {
    console.log(files);
    }
});


function readFile(file){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();  
    reader.onload = () => {
        resolve(reader.result );
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}


async function submitFiles() {
    for (let file in files) {
        if (file === "length") {
            return;
        }
        const fileText = await readFile(files[file]);
        let hands = fileText.split("Poker Hand");
        hands = hands.slice(1,hands.length);
        let count = 0
        for (const hand of hands) {
            count++
            await sleep(1);
            await fetchPostHands(hand);
            console.log(count);
        }
    }
}

async function fetchPostHands(hand) {
    const response = await fetch($BASE_URL + "/api/hands", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ hand })
        });
    const result = await response.json();
    console.log(result);
}

</script>

<input bind:files type="file" accept=".txt" multiple>
<button onclick={submitFiles}>Submit</button>