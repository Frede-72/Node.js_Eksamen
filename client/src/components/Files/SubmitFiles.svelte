<script>
import { BASE_URL } from "../../stores/generalStore";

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
        console.log(fileText,2);
        let hands = fileText.split("Poker Hand");
        console.log(hands[0]);
        hands = hands.slice(1,hands.length);
        hands.forEach(async hand => {
            const response = await fetch($BASE_URL + "/api/hands", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ hand })
            });
        const result = await response.json();
        console.log(result);
        });
    }
}

</script>

<input bind:files type="file" accept=".txt" multiple>
<button onclick={submitFiles}>Submit</button>